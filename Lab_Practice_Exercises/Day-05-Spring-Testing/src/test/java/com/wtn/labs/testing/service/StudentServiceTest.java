package com.wtn.labs.testing.service;

import com.wtn.labs.testing.entity.Student;
import com.wtn.labs.testing.exception.StudentNotFoundException;
import com.wtn.labs.testing.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent;

    @BeforeEach
    void setUp() {
        sampleStudent = new Student(1L, "Aarav Sharma", "CSE", "aarav@campus.edu", 89.5);
    }

    @Test
    @DisplayName("Exercise 2.1 - Should create and persist a new student")
    void createStudent_returnsSavedStudent() {
        when(studentRepository.save(any(Student.class))).thenReturn(sampleStudent);

        Student saved = studentService.createStudent(sampleStudent);

        assertThat(saved.getStudentId()).isEqualTo(1L);
        assertThat(saved.getStudentName()).isEqualTo("Aarav Sharma");
        verify(studentRepository, times(1)).save(sampleStudent);
    }

    @Test
    @DisplayName("Exercise 2.2 - Should retrieve student when ID exists")
    void getStudentById_found() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));

        Student found = studentService.getStudentById(1L);

        assertThat(found.getEmail()).isEqualTo("aarav@campus.edu");
        verify(studentRepository, times(1)).findById(1L);
    }

    @Test
    @DisplayName("Exercise 2.2 - Should return all students")
    void getAllStudents_returnsList() {
        Student second = new Student(2L, "Priya Nair", "ECE", "priya@campus.edu", 93.0);
        when(studentRepository.findAll()).thenReturn(List.of(sampleStudent, second));

        List<Student> list = studentService.getAllStudents();

        assertThat(list).hasSize(2);
        verify(studentRepository).findAll();
    }

    @Test
    @DisplayName("Exercise 2.3 - Should throw StudentNotFoundException when ID is missing")
    void getStudentById_notFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.getStudentById(99L))
                .isInstanceOf(StudentNotFoundException.class)
                .hasMessageContaining("99");

        verify(studentRepository, times(1)).findById(99L);
    }

    @Test
    @DisplayName("Exercise 2.4 - Should delete student when ID exists")
    void deleteStudent_found() {
        when(studentRepository.existsById(1L)).thenReturn(true);

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).deleteById(1L);
    }

    @Test
    @DisplayName("Exercise 2.4 - Should throw exception when deleting missing student")
    void deleteStudent_notFound() {
        when(studentRepository.existsById(404L)).thenReturn(false);

        assertThatThrownBy(() -> studentService.deleteStudent(404L))
                .isInstanceOf(StudentNotFoundException.class);

        verify(studentRepository, never()).deleteById(anyLong());
    }

    @Test
    @DisplayName("Bonus - Should update existing student details")
    void updateStudent_success() {
        Student updated = new Student(null, "Aarav S.", "AI-DS", "aarav.s@campus.edu", 95.0);
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));
        when(studentRepository.save(any(Student.class))).thenAnswer(inv -> inv.getArgument(0));

        Student result = studentService.updateStudent(1L, updated);

        assertThat(result.getDepartment()).isEqualTo("AI-DS");
        assertThat(result.getMarks()).isEqualTo(95.0);
        verify(studentRepository).save(sampleStudent);
    }
}
