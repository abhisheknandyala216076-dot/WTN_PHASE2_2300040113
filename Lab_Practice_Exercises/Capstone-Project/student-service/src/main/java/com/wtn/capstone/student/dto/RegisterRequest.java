package com.wtn.capstone.student.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
        @NotBlank(message = "Username is required")
        @Size(min = 3, max = 50, message = "Username must be between 3 and 50 characters")
        String username,

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 6, max = 100, message = "Password must be at least 6 characters")
        String password,

        @NotBlank(message = "First name is required")
        @Size(max = 60)
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 60)
        String lastName,

        @Pattern(regexp = "^[0-9+\\-()\\s]{7,20}$", message = "Invalid phone number")
        String phone,

        @NotBlank(message = "Department is required")
        @Size(max = 80)
        String department,

        @Min(value = 1, message = "Semester must be at least 1")
        @Max(value = 8, message = "Semester cannot exceed 8")
        Integer semester
) {
}
