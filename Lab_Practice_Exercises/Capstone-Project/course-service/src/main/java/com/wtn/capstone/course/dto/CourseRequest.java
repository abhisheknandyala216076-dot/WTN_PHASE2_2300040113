package com.wtn.capstone.course.dto;

import jakarta.validation.constraints.*;

public record CourseRequest(
        @NotBlank(message = "Course code is required")
        @Size(max = 30)
        String courseCode,

        @NotBlank(message = "Course title is required")
        @Size(max = 150)
        String title,

        @Size(max = 500)
        String description,

        @NotBlank(message = "Department is required")
        @Size(max = 80)
        String department,

        @NotNull(message = "Credits are required")
        @Min(value = 1, message = "Credits must be at least 1")
        @Max(value = 6, message = "Credits cannot exceed 6")
        Integer credits,

        @NotBlank(message = "Faculty name is required")
        @Size(max = 100)
        String facultyName,

        @NotNull(message = "Semester is required")
        @Min(value = 1)
        @Max(value = 8)
        Integer semester,

        Boolean active
) {
}
