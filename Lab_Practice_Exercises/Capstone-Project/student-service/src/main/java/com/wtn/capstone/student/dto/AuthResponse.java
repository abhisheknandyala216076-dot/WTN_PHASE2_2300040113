package com.wtn.capstone.student.dto;

public record AuthResponse(
        String token,
        String tokenType,
        long expiresInMs,
        Long userId,
        String username,
        String email,
        String fullName,
        String role,
        Long studentId,
        String studentCode
) {
}
