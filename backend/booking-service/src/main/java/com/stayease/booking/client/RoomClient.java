package com.stayease.booking.client;

import lombok.Data;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@FeignClient(name = "room-service")
public interface RoomClient {

    @GetMapping("/api/rooms/{id}")
    RoomSummary getRoomById(@PathVariable("id") Long id);

    @PatchMapping("/api/rooms/{id}/status")
    void updateRoomStatus(@PathVariable("id") Long id, @RequestBody Map<String, String> body);

    @Data
    class RoomSummary {
        private Long id;
        private Long hotelId;
        private Long categoryId;
        private String categoryName;
        private BigDecimal pricePerNight;
        private Integer maxOccupancy;
        private String roomNumber;
        private String status;
    }
}
