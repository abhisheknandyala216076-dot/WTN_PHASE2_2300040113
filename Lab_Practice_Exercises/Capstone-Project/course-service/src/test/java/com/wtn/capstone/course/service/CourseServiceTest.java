package com.wtn.capstone.course.service;

import com.wtn.capstone.course.dto.CourseRequest;
import com.wtn.capstone.course.dto.CourseResponse;
import com.wtn.capstone.course.entity.Course;
import com.wtn.capstone.course.exception.DuplicateResourceException;
import com.wtn.capstone.course.exception.ResourceNotFoundException;
import com.wtn.capstone.course.repository.CourseRepository;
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
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    @Test
    void createCourse_success_normalizesCodeToUppercase() {
        CourseRequest req = new CourseRequest(
                "cs509", "Distributed Systems", "Consensus & replication",
                "Computer Science", 4, "Dr. Vikram Mehta", 6, true
        );
        when(courseRepository.existsByCourseCode("CS509")).thenReturn(false);
        when(courseRepository.save(any(Course.class))).thenAnswer(inv -> {
            Course c = inv.getArgument(0);
            c.setId(15L);
            return c;
        });

        CourseResponse res = courseService.createCourse(req);

        assertEquals(15L, res.id());
        assertEquals("CS509", res.courseCode());
        assertTrue(res.active());
    }

    @Test
    void createCourse_duplicateCode_throwsConflict() {
        CourseRequest req = new CourseRequest(
                "CS501", "Dup", "Desc", "CS", 3, "Prof", 5, true
        );
        when(courseRepository.existsByCourseCode("CS501")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> courseService.createCourse(req));
        verify(courseRepository, never()).save(any());
    }

    @Test
    void getCourseById_missing_throwsNotFound() {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> courseService.getCourseById(99L));
    }

    @Test
    void getAllCourses_withSearch_delegatesToSearchQuery() {
        Course c = new Course();
        c.setId(1L);
        c.setCourseCode("CS501");
        c.setTitle("Full Stack Microservices");
        c.setDepartment("Computer Science");
        c.setCredits(4);
        c.setFacultyName("Dr. Vikram Mehta");
        c.setSemester(5);
        when(courseRepository.findByTitleContainingIgnoreCaseOrCourseCodeContainingIgnoreCase("Full", "Full"))
                .thenReturn(List.of(c));

        List<CourseResponse> list = courseService.getAllCourses("Full", null);
        assertEquals(1, list.size());
        assertEquals("CS501", list.get(0).courseCode());
    }
}
