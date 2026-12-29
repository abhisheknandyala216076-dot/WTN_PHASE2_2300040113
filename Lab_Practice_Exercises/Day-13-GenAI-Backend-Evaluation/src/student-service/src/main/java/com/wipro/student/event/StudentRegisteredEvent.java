package com.wipro.student.event;

import java.time.Instant;

public record StudentRegisteredEvent(
        Long studentId,
        String name,
        String email,
        String department,
        Long courseId,
        Instant registeredAt
) {
}
