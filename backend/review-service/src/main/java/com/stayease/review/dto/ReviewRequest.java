package com.stayease.review.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ReviewRequest {
    @NotNull(message = "Hotel ID is required")
    private Long hotelId;

    private Long bookingId;

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer rating;

    @Size(max = 120)
    private String title;

    @NotBlank(message = "Review comment is required")
    @Size(min = 5, max = 1500, message = "Comment must be between 5 and 1500 characters")
    private String comment;
}
