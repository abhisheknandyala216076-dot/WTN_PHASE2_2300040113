package com.wtn.capstone.student.dto;

import java.util.List;

public record StudentDashboardResponse(
        StudentResponse student,
        List<CourseDto> courses,
        List<MarkDto> marks,
        double averagePercentage,
        boolean courseServiceFallback,
        boolean marksServiceFallback,
        String message
) {
}
