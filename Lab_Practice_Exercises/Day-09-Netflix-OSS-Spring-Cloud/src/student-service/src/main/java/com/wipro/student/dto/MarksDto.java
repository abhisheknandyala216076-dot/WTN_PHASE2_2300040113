package com.wipro.student.dto;

public record MarksDto(Long id, Long studentId, Long courseId, double score, String semester, String grade, String status) {
}
