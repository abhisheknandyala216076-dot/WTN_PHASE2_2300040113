package com.wtn.capstone.student.event;

import java.time.LocalDateTime;

public record StudentRegisteredEvent(
        Long studentId,
        String studentCode,
        String fullName,
        String email,
        String department,
        Integer semester,
        LocalDateTime registeredAt
) {
}
