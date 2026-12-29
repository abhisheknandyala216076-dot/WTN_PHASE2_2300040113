package com.wtn.capstone.student.service;

import com.wtn.capstone.student.dto.AuthResponse;
import com.wtn.capstone.student.dto.LoginRequest;
import com.wtn.capstone.student.dto.RegisterRequest;
import com.wtn.capstone.student.entity.Role;
import com.wtn.capstone.student.entity.Student;
import com.wtn.capstone.student.entity.User;
import com.wtn.capstone.student.event.StudentRegisteredEvent;
import com.wtn.capstone.student.exception.DuplicateResourceException;
import com.wtn.capstone.student.kafka.StudentEventProducer;
import com.wtn.capstone.student.repository.StudentRepository;
import com.wtn.capstone.student.repository.UserRepository;
import com.wtn.capstone.student.security.JwtService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private StudentRepository studentRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtService jwtService;
    @Mock
    private AuthenticationManager authenticationManager;
    @Mock
    private StudentEventProducer studentEventProducer;

    @InjectMocks
    private AuthService authService;

    @Test
    void registerStudent_success_publishesKafkaEventAndReturnsToken() {
        RegisterRequest req = new RegisterRequest(
                "kavya", "kavya@capstone.edu", "pass1234",
                "Kavya", "Menon", "9876543219", "Computer Science", 4
        );

        when(userRepository.existsByUsername("kavya")).thenReturn(false);
        when(userRepository.existsByEmail("kavya@capstone.edu")).thenReturn(false);
        when(studentRepository.existsByEmail("kavya@capstone.edu")).thenReturn(false);
        when(passwordEncoder.encode("pass1234")).thenReturn("hashed-pass");

        when(userRepository.save(any(User.class))).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(10L);
            return u;
        });
        when(studentRepository.save(any(Student.class))).thenAnswer(inv -> {
            Student s = inv.getArgument(0);
            s.setId(20L);
            return s;
        });
        when(jwtService.generateToken(any(User.class), eq(20L), anyString())).thenReturn("mock-jwt-token");
        when(jwtService.getExpirationMs()).thenReturn(86400000L);

        AuthResponse res = authService.registerStudent(req);

        assertEquals("mock-jwt-token", res.token());
        assertEquals("ROLE_STUDENT", res.role());
        assertEquals(20L, res.studentId());
        verify(studentEventProducer, times(1)).publishStudentRegistered(any(StudentRegisteredEvent.class));
    }

    @Test
    void registerStudent_duplicateUsername_throwsConflict() {
        RegisterRequest req = new RegisterRequest(
                "admin", "new@capstone.edu", "pass1234",
                "New", "User", "9876543219", "Computer Science", 1
        );
        when(userRepository.existsByUsername("admin")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> authService.registerStudent(req));
        verify(userRepository, never()).save(any());
        verify(studentEventProducer, never()).publishStudentRegistered(any());
    }

    @Test
    void login_validCredentials_returnsJwtResponse() {
        User user = new User("aarav", "aarav@capstone.edu", "encoded", "Aarav Sharma", Role.ROLE_STUDENT);
        user.setId(3L);
        Student student = new Student();
        student.setId(1L);
        student.setStudentCode("STU-2026-001");
        student.setUserId(3L);

        when(userRepository.findByUsername("aarav")).thenReturn(Optional.of(user));
        when(studentRepository.findByUserId(3L)).thenReturn(Optional.of(student));
        when(jwtService.generateToken(user, 1L, "STU-2026-001")).thenReturn("jwt-123");
        when(jwtService.getExpirationMs()).thenReturn(86400000L);

        AuthResponse res = authService.login(new LoginRequest("aarav", "student123"));

        verify(authenticationManager).authenticate(any(UsernamePasswordAuthenticationToken.class));
        assertEquals("jwt-123", res.token());
        assertEquals("STU-2026-001", res.studentCode());
        assertEquals("ROLE_STUDENT", res.role());
    }
}
