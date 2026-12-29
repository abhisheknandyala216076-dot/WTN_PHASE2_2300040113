package com.stayease.hotel.dto;

import com.stayease.hotel.entity.Hotel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HotelDto {
    private Long id;
    private String name;
    private String city;
    private String state;
    private String address;
    private String description;
    private Integer starRating;
    private Double averageRating;
    private Integer reviewCount;
    private BigDecimal minPricePerNight;
    private String imageUrl;
    private List<String> galleryUrls;
    private List<String> amenities;
    private String checkInTime;
    private String checkOutTime;
    private String phone;
    private String email;
    private Long managerId;
    private Boolean active;
    private LocalDateTime createdAt;

    public static HotelDto fromEntity(Hotel h) {
        return HotelDto.builder()
                .id(h.getId())
                .name(h.getName())
                .city(h.getCity())
                .state(h.getState())
                .address(h.getAddress())
                .description(h.getDescription())
                .starRating(h.getStarRating())
                .averageRating(h.getAverageRating())
                .reviewCount(h.getReviewCount())
                .minPricePerNight(h.getMinPricePerNight())
                .imageUrl(h.getImageUrl())
                .galleryUrls(splitCsv(h.getGalleryUrls()))
                .amenities(splitCsv(h.getAmenities()))
                .checkInTime(h.getCheckInTime())
                .checkOutTime(h.getCheckOutTime())
                .phone(h.getPhone())
                .email(h.getEmail())
                .managerId(h.getManagerId())
                .active(h.getActive())
                .createdAt(h.getCreatedAt())
                .build();
    }

    private static List<String> splitCsv(String raw) {
        if (raw == null || raw.isBlank()) {
            return Collections.emptyList();
        }
        return Arrays.stream(raw.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
    }
}
