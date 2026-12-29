package com.stayease.room.dto;

import com.stayease.room.entity.Room;
import com.stayease.room.entity.RoomStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoomDto {
    private Long id;
    private Long hotelId;
    private Long categoryId;
    private String categoryName;
    private BigDecimal pricePerNight;
    private Integer maxOccupancy;
    private String bedType;
    private String roomNumber;
    private Integer floor;
    private RoomStatus status;

    public static RoomDto fromEntity(Room r) {
        return RoomDto.builder()
                .id(r.getId())
                .hotelId(r.getHotelId())
                .categoryId(r.getCategory().getId())
                .categoryName(r.getCategory().getName())
                .pricePerNight(r.getCategory().getPricePerNight())
                .maxOccupancy(r.getCategory().getMaxOccupancy())
                .bedType(r.getCategory().getBedType())
                .roomNumber(r.getRoomNumber())
                .floor(r.getFloor())
                .status(r.getStatus())
                .build();
    }
}
