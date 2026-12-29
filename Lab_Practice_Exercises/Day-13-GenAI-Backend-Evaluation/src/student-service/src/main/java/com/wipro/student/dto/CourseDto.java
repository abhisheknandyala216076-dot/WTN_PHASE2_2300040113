package com.wipro.student.dto;

public record CourseDto(
        Long id,
        String code,
        String name,
        String department,
        int credits,
        String status,
        boolean fallback,
        String message
) {
    public static CourseDto degraded(Long courseId, String reason) {
        return new CourseDto(
                courseId,
                "UNAVAILABLE",
                "Course service temporarily unavailable (Fallback)",
                "N/A",
                0,
                "DEGRADED",
                true,
                "Fallback triggered due to: " + reason
        );
    }
}
