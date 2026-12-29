package com.wtn.capstone.student.client;

import com.wtn.capstone.student.dto.CourseDto;
import com.wtn.capstone.student.dto.MarkDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class ExternalIntegrationService {

    private static final Logger log = LoggerFactory.getLogger(ExternalIntegrationService.class);

    private final CourseServiceClient courseServiceClient;
    private final MarksServiceClient marksServiceClient;

    public ExternalIntegrationService(
            CourseServiceClient courseServiceClient,
            MarksServiceClient marksServiceClient) {
        this.courseServiceClient = courseServiceClient;
        this.marksServiceClient = marksServiceClient;
    }

    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "coursesFallback")
    public List<CourseDto> fetchCourses() {
        return courseServiceClient.getAllCourses();
    }

    public List<CourseDto> coursesFallback(Throwable throwable) {
        log.warn("Circuit Breaker fallback triggered for COURSE-SERVICE: {}", throwable.getMessage());
        return null;
    }

    @CircuitBreaker(name = "marksServiceCB", fallbackMethod = "marksFallback")
    public List<MarkDto> fetchMarksForStudent(Long studentId) {
        return marksServiceClient.getMarksByStudentId(studentId);
    }

    public List<MarkDto> marksFallback(Long studentId, Throwable throwable) {
        log.warn("Circuit Breaker fallback triggered for MARKS-SERVICE (studentId={}): {}",
                studentId, throwable.getMessage());
        return null;
    }

    public List<CourseDto> emptyCourses() {
        return Collections.emptyList();
    }

    public List<MarkDto> emptyMarks() {
        return Collections.emptyList();
    }
}
