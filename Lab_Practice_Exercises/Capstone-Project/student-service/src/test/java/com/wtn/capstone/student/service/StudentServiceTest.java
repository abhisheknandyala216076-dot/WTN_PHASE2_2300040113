package com.wtn.capstone.student.service;

import com.wtn.capstone.student.client.ExternalIntegrationService;
import com.wtn.capstone.student.dto.CourseDto;
import com.wtn.capstone.student.dto.MarkDto;
import com.wtn.capstone.student.dto.StudentDashboardResponse;
import com.wtn.capstone.student.dto.StudentRequest;
import com.wtn.capstone.student.dto.StudentResponse;
import com.wtn.capstone.student.entity.Student;
import com.wtn.capstone.student.event.StudentRegisteredEvent;
import com.wtn.capstone.student.exception.DuplicateResourceException;
import com.wtn.capstone.student.exception.ResourceNotFoundException;
import com.wtn.capstone.student.kafka.StudentEventProducer;
import com.wtn.capstone.student.repository.StudentRepository;
import com.wtn.capstone.student.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private ExternalIntegrationService externalIntegrationService;
    @Mock
    private StudentEventProducer studentEventProducer;

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent() {
        Student s = new Student();
        s.setId(1L);
        s.setStudentCode("STU-2026-001");
        s.setFirstName("Aarav");
        s.setLastName("Sharma");
        s.setEmail("aarav@capstone.edu");
        s.setPhone("9876543210");
        s.setDepartment("Computer Science");
        s.setSemester(5);
        s.setEnrollmentDate(LocalDate.of(2024, 8, 1));
        return s;
    }

    @Test
    void createStudent_success_emitsEvent() {
        StudentRequest req = new StudentRequest(
                "STU-2026-099", "Dev", "Kapoor", "dev@capstone.edu",
                "9876500001", "Computer Science", 3, LocalDate.of(2025, 8, 1)
        );
        when(studentRepository.existsByEmail("dev@capstone.edu")).thenReturn(false);
        when(studentRepository.existsByStudentCode("STU-2026-099")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenAnswer(inv -> {
            Student s = inv.getArgument(0);
            s.setId(99L);
            return s;
        });

        StudentResponse res = studentService.createStudent(req);

        assertEquals("STU-2026-099", res.studentCode());
        assertEquals("Dev Kapoor", res.fullName());
        verify(studentEventProducer, times(1)).publishStudentRegistered(any(StudentRegisteredEvent.class));
    }

    @Test
    void createStudent_duplicateEmail_throwsConflict() {
        StudentRequest req = new StudentRequest(
                null, "Aarav", "Dup", "aarav@capstone.edu",
                "9876543210", "CS", 5, null
        );
        when(studentRepository.existsByEmail("aarav@capstone.edu")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> studentService.createStudent(req));
        verify(studentRepository, never()).save(any());
    }

    @Test
    void getStudentDashboard_whenDownstreamFallback_returnsGracefulResponse() {
        Student s = sampleStudent();
        when(studentRepository.findById(1L)).thenReturn(Optional.of(s));
        when(externalIntegrationService.fetchCourses()).thenReturn(null);
        when(externalIntegrationService.fetchMarksForStudent(1L)).thenReturn(List.of(
                new MarkDto(1L, 1L, "STU-2026-001", "aarav@capstone.edu",
                        1L, "CS501", "Full Stack", 85.0, 100.0, 85.0, "A", "PASS", 5, "FINAL")
        ));
        var adminAuth = new UsernamePasswordAuthenticationToken(
                "admin", "token", List.of(new SimpleGrantedAuthority("ROLE_ADMIN"))
        );

        StudentDashboardResponse dashboard = studentService.getStudentDashboard(1L, adminAuth);

        assertTrue(dashboard.courseServiceFallback());
        assertFalse(dashboard.marksServiceFallback());
        assertEquals(85.0, dashboard.averagePercentage());
        assertTrue(dashboard.courses().isEmpty());
        assertEquals(1, dashboard.marks().size());
    }

    @Test
    void deleteStudent_notFound_throwsResourceNotFound() {
        when(studentRepository.findById(404L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> studentService.deleteStudent(404L));
    }
}
