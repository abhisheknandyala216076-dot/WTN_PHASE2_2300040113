package com.wtn.capstone.marks.dto;

public record MarksSummaryResponse(
        int totalRecords,
        double averagePercentage,
        double gpa,
        long passedCount,
        long failedCount
) {
}
