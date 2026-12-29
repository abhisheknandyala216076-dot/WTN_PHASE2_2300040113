package com.wtn.capstone.course.dto;

import java.time.LocalDateTime;

public record CourseResponse(
        Long id,
        String courseCode,
        String title,
        String description,
        String department,
        Integer credits,
        String facultyName,
        Integer semester,
        boolean active,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
