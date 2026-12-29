package com.wtn.capstone.marks.dto;

import jakarta.validation.constraints.*;

public record MarkRequest(
        @NotNull(message = "Student ID is required")
        Long studentId,

        @NotBlank(message = "Student code is required")
        String studentCode,

        @NotBlank(message = "Student email is required")
        @Email(message = "Invalid student email")
        String studentEmail,

        @NotNull(message = "Course ID is required")
        Long courseId,

        @NotBlank(message = "Course code is required")
        String courseCode,

        @NotBlank(message = "Course title is required")
        String courseTitle,

        @NotNull(message = "Marks obtained is required")
        @DecimalMin(value = "0.0", message = "Marks cannot be negative")
        Double marksObtained,

        @NotNull(message = "Max marks is required")
        @DecimalMin(value = "1.0", message = "Max marks must be positive")
        Double maxMarks,

        @NotNull(message = "Semester is required")
        @Min(1)
        @Max(8)
        Integer semester,

        @NotBlank(message = "Exam type is required")
        String examType
) {
}
