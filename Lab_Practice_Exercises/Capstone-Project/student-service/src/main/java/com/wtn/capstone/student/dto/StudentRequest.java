package com.wtn.capstone.student.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record StudentRequest(
        @Size(max = 30, message = "Student code cannot exceed 30 characters")
        String studentCode,

        @NotBlank(message = "First name is required")
        @Size(max = 60)
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 60)
        String lastName,

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        String email,

        @Pattern(regexp = "^$|^[0-9+\\-()\\s]{7,20}$", message = "Invalid phone number")
        String phone,

        @NotBlank(message = "Department is required")
        @Size(max = 80)
        String department,

        @NotNull(message = "Semester is required")
        @Min(value = 1, message = "Semester must be at least 1")
        @Max(value = 8, message = "Semester cannot exceed 8")
        Integer semester,

        LocalDate enrollmentDate
) {
}
