package com.wtn.capstone.marks.dto;

import java.time.LocalDateTime;

public record MarkResponse(
        Long id,
        Long studentId,
        String studentCode,
        String studentEmail,
        Long courseId,
        String courseCode,
        String courseTitle,
        Double marksObtained,
        Double maxMarks,
        Double percentage,
        String grade,
        String status,
        Integer semester,
        String examType,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
