package com.wtn.capstone.student.dto;

public record CourseDto(
        Long id,
        String courseCode,
        String title,
        String description,
        String department,
        Integer credits,
        String facultyName,
        Integer semester,
        boolean active
) {
}
