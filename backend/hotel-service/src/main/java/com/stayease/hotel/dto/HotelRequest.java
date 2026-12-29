package com.stayease.hotel.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class HotelRequest {
    @NotBlank(message = "Hotel name is required")
    @Size(min = 2, max = 150)
    private String name;

    @NotBlank(message = "City is required")
    private String city;

    private String state;

    @NotBlank(message = "Address is required")
    private String address;

    @Size(max = 2000)
    private String description;

    @NotNull(message = "Star rating is required")
    @Min(value = 1, message = "Star rating must be between 1 and 5")
    @Max(value = 5, message = "Star rating must be between 1 and 5")
    private Integer starRating;

    @DecimalMin(value = "0.0", inclusive = false, message = "Starting price must be positive")
    private BigDecimal minPricePerNight;

    private String imageUrl;
    private List<String> galleryUrls;
    private List<String> amenities;
    private String checkInTime;
    private String checkOutTime;
    private String phone;

    @Email(message = "Please provide a valid contact email")
    private String email;

    private Long managerId;
}
