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
                "Returning graceful fallback response because course-service is unreachable or failing: " + reason
        );
    }
}
