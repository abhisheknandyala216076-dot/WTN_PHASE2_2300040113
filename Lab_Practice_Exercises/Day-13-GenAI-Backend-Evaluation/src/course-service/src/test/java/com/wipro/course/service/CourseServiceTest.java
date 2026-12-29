package com.wipro.course.service;

import com.wipro.course.entity.Course;
import com.wipro.course.exception.ResourceNotFoundException;
import com.wipro.course.repository.CourseRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    @Test
    void createCourse_success() {
        Course course = new Course(null, "CS301", "Microservices", "CSE", 4);
        Course saved = new Course(1L, "CS301", "Microservices", "CSE", 4);
        when(courseRepository.findByCode("CS301")).thenReturn(Optional.empty());
        when(courseRepository.save(any(Course.class))).thenReturn(saved);

        Course result = courseService.createCourse(course);

        assertEquals(1L, result.getId());
        assertEquals("CS301", result.getCode());
        verify(courseRepository).save(course);
    }

    @Test
    void createCourse_duplicateCode_throwsException() {
        Course existing = new Course(1L, "CS301", "Microservices", "CSE", 4);
        when(courseRepository.findByCode("CS301")).thenReturn(Optional.of(existing));

        assertThrows(IllegalArgumentException.class, () -> courseService.createCourse(existing));
        verify(courseRepository, never()).save(any());
    }

    @Test
    void getCourseById_notFound_throwsException() {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> courseService.getCourseById(99L));
    }
}
