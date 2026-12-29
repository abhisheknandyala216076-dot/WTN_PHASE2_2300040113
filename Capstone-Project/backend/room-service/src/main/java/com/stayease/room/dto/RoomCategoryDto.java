package com.stayease.room.dto;

import com.stayease.room.entity.RoomCategory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoomCategoryDto {
    private Long id;
    private Long hotelId;
    private String name;
    private String description;
    private BigDecimal pricePerNight;
    private Integer maxOccupancy;
    private String bedType;
    private Integer areaSqFt;
    private List<String> amenities;
    private String imageUrl;
    private Boolean active;
    private long totalRooms;
    private long availableRooms;

    public static RoomCategoryDto fromEntity(RoomCategory c, long totalRooms, long availableRooms) {
        return RoomCategoryDto.builder()
                .id(c.getId())
                .hotelId(c.getHotelId())
                .name(c.getName())
                .description(c.getDescription())
                .pricePerNight(c.getPricePerNight())
                .maxOccupancy(c.getMaxOccupancy())
                .bedType(c.getBedType())
                .areaSqFt(c.getAreaSqFt())
                .amenities(splitCsv(c.getAmenities()))
                .imageUrl(c.getImageUrl())
                .active(c.getActive())
                .totalRooms(totalRooms)
                .availableRooms(availableRooms)
                .build();
    }

    private static List<String> splitCsv(String raw) {
        if (raw == null || raw.isBlank()) return Collections.emptyList();
        return Arrays.stream(raw.split(",")).map(String::trim).filter(s -> !s.isEmpty()).toList();
    }
}
