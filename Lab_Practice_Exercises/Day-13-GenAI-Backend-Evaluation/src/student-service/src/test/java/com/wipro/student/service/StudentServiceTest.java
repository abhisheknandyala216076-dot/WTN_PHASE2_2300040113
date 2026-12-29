package com.wipro.student.service;

import com.wipro.student.client.MarksClient;
import com.wipro.student.dto.CourseDto;
import com.wipro.student.dto.MarksDto;
import com.wipro.student.dto.StudentDetailsResponse;
import com.wipro.student.entity.Student;
import com.wipro.student.event.StudentRegisteredEvent;
import com.wipro.student.exception.ResourceNotFoundException;
import com.wipro.student.kafka.StudentEventProducer;
import com.wipro.student.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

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
    private CourseIntegrationService courseIntegrationService;
    @Mock
    private MarksClient marksClient;
    @Mock
    private StudentEventProducer eventProducer;

    @InjectMocks
    private StudentService studentService;

    @Test
    void registerStudent_savesAndPublishesKafkaEvent() {
        Student input = new Student(null, "Aarav Sharma", "aarav@wipro.com", "CSE", 1L);
        Student saved = new Student(1L, "Aarav Sharma", "aarav@wipro.com", "CSE", 1L);
        when(studentRepository.findByEmail("aarav@wipro.com")).thenReturn(Optional.empty());
        when(studentRepository.save(input)).thenReturn(saved);

        Student result = studentService.registerStudent(input);

        assertEquals(1L, result.getId());
        verify(studentRepository).save(input);
        verify(eventProducer).publishStudentRegistered(any(StudentRegisteredEvent.class));
    }

    @Test
    void registerStudent_duplicateEmail_throwsAndDoesNotPublish() {
        Student existing = new Student(1L, "Aarav Sharma", "aarav@wipro.com", "CSE", 1L);
        when(studentRepository.findByEmail("aarav@wipro.com")).thenReturn(Optional.of(existing));

        assertThrows(IllegalArgumentException.class, () -> studentService.registerStudent(existing));
        verify(studentRepository, never()).save(any());
        verify(eventProducer, never()).publishStudentRegistered(any());
    }

    @Test
    void getStudentDetails_aggregatesCourseAndMarks() {
        Student student = new Student(1L, "Aarav Sharma", "aarav@wipro.com", "CSE", 1L);
        CourseDto course = new CourseDto(1L, "CS301", "Microservices", "CSE", 4, "AVAILABLE", false, "Live");
        List<MarksDto> marks = List.of(new MarksDto(1L, 1L, 1L, 88.5, "Sem 5", "A", "PASS"));

        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(courseIntegrationService.fetchCourse(1L)).thenReturn(course);
        when(marksClient.getMarksByStudentId(1L)).thenReturn(marks);

        StudentDetailsResponse response = studentService.getStudentDetails(1L);

        assertEquals("Aarav Sharma", response.student().getName());
        assertEquals("CS301", response.course().code());
        assertEquals(1, response.marks().size());
    }

    @Test
    void getStudentById_notFound_throwsResourceNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> studentService.getStudentById(99L));
    }
}
