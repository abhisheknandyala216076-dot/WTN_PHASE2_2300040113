package com.stayease.room.dto;

import com.stayease.room.entity.RoomStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RoomRequest {
    @NotNull(message = "Hotel ID is required")
    private Long hotelId;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotBlank(message = "Room number is required")
    private String roomNumber;

    private Integer floor;
    private RoomStatus status;
}
