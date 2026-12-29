package com.wipro.student.service;

import com.wipro.student.client.CourseClient;
import com.wipro.student.dto.CourseDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class CourseIntegrationService {

    private static final Logger log = LoggerFactory.getLogger(CourseIntegrationService.class);

    private final CourseClient courseClient;

    public CourseIntegrationService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "getCourseFallback")
    public CourseDto fetchCourse(Long courseId) {
        CourseDto raw = courseClient.getCourseById(courseId);
        return new CourseDto(
                raw.id(),
                raw.code(),
                raw.name(),
                raw.department(),
                raw.credits(),
                "AVAILABLE",
                false,
                "Course details fetched live from COURSE-SERVICE."
        );
    }

    public CourseDto getCourseFallback(Long courseId, Throwable ex) {
        log.warn("Circuit Breaker fallback triggered for courseId={} | cause={}", courseId, ex.getMessage());
        return CourseDto.degraded(courseId, ex.getClass().getSimpleName());
    }
}
