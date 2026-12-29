package com.stayease.room.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class RoomCategoryRequest {
    @NotNull(message = "Hotel ID is required")
    private Long hotelId;

    @NotBlank(message = "Category name is required")
    private String name;

    private String description;

    @NotNull(message = "Price per night is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Price per night must be positive")
    private BigDecimal pricePerNight;

    @NotNull(message = "Max occupancy is required")
    @Min(1)
    @Max(12)
    private Integer maxOccupancy;

    private String bedType;
    private Integer areaSqFt;
    private List<String> amenities;
    private String imageUrl;
}
