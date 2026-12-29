package com.wtn.capstone.student.dto;

public record MarkDto(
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
        String examType
) {
}
