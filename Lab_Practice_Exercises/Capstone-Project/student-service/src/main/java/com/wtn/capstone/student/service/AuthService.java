package com.wtn.capstone.student.service;

import com.wtn.capstone.student.dto.AuthResponse;
import com.wtn.capstone.student.dto.LoginRequest;
import com.wtn.capstone.student.dto.RegisterRequest;
import com.wtn.capstone.student.entity.Role;
import com.wtn.capstone.student.entity.Student;
import com.wtn.capstone.student.entity.User;
import com.wtn.capstone.student.event.StudentRegisteredEvent;
import com.wtn.capstone.student.exception.DuplicateResourceException;
import com.wtn.capstone.student.exception.ResourceNotFoundException;
import com.wtn.capstone.student.kafka.StudentEventProducer;
import com.wtn.capstone.student.repository.StudentRepository;
import com.wtn.capstone.student.repository.UserRepository;
import com.wtn.capstone.student.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final StudentEventProducer studentEventProducer;

    public AuthService(
            UserRepository userRepository,
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager,
            StudentEventProducer studentEventProducer) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.studentEventProducer = studentEventProducer;
    }

    @Transactional
    public AuthResponse registerStudent(RegisterRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new DuplicateResourceException("Username '" + request.username() + "' is already taken");
        }
        if (userRepository.existsByEmail(request.email()) || studentRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email '" + request.email() + "' is already registered");
        }

        String fullName = (request.firstName().trim() + " " + request.lastName().trim()).trim();

        User user = new User(
                request.username().trim(),
                request.email().trim().toLowerCase(),
                passwordEncoder.encode(request.password()),
                fullName,
                Role.ROLE_STUDENT
        );
        User savedUser = userRepository.save(user);

        Student student = new Student();
        student.setStudentCode(generateStudentCode());
        student.setFirstName(request.firstName().trim());
        student.setLastName(request.lastName().trim());
        student.setEmail(savedUser.getEmail());
        student.setPhone(request.phone());
        student.setDepartment(request.department().trim());
        student.setSemester(request.semester() != null ? request.semester() : 1);
        student.setEnrollmentDate(LocalDate.now());
        student.setUserId(savedUser.getId());
        Student savedStudent = studentRepository.save(student);

        studentEventProducer.publishStudentRegistered(new StudentRegisteredEvent(
                savedStudent.getId(),
                savedStudent.getStudentCode(),
                fullName,
                savedStudent.getEmail(),
                savedStudent.getDepartment(),
                savedStudent.getSemester(),
                LocalDateTime.now()
        ));

        String token = jwtService.generateToken(savedUser, savedStudent.getId(), savedStudent.getStudentCode());
        return new AuthResponse(
                token,
                "Bearer",
                jwtService.getExpirationMs(),
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getFullName(),
                savedUser.getRole().name(),
                savedStudent.getId(),
                savedStudent.getStudentCode()
        );
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username().trim(), request.password())
        );

        User user = userRepository.findByUsername(request.username().trim())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + request.username()));

        Student student = studentRepository.findByUserId(user.getId()).orElse(null);
        Long studentId = student != null ? student.getId() : null;
        String studentCode = student != null ? student.getStudentCode() : null;

        String token = jwtService.generateToken(user, studentId, studentCode);
        return new AuthResponse(
                token,
                "Bearer",
                jwtService.getExpirationMs(),
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                user.getRole().name(),
                studentId,
                studentCode
        );
    }

    public AuthResponse getCurrentUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        Student student = studentRepository.findByUserId(user.getId()).orElse(null);
        Long studentId = student != null ? student.getId() : null;
        String studentCode = student != null ? student.getStudentCode() : null;
        return new AuthResponse(
                null,
                "Bearer",
                jwtService.getExpirationMs(),
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                user.getRole().name(),
                studentId,
                studentCode
        );
    }

    private String generateStudentCode() {
        String suffix = UUID.randomUUID().toString().substring(0, 4).toUpperCase();
        return "STU-" + Year.now().getValue() + "-" + suffix;
    }
}
