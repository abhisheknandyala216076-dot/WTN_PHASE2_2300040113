package com.wtn.capstone.marks.dto;

import java.time.LocalDateTime;

public record NotificationResponse(
        Long id,
        String recipientEmail,
        Long studentId,
        String studentCode,
        String type,
        String title,
        String message,
        boolean readStatus,
        LocalDateTime createdAt
) {
}
