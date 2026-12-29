package com.wtn.capstone.student.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record StudentResponse(
        Long id,
        String studentCode,
        String firstName,
        String lastName,
        String fullName,
        String email,
        String phone,
        String department,
        Integer semester,
        LocalDate enrollmentDate,
        Long userId,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
