package com.stayease.room.controller;

import com.stayease.room.dto.RoomDto;
import com.stayease.room.dto.RoomRequest;
import com.stayease.room.entity.RoomStatus;
import com.stayease.room.service.RoomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@Tag(name = "Rooms", description = "Room inventory and availability APIs")
public class RoomController {

    private final RoomService roomService;

    @GetMapping("/hotel/{hotelId}")
    @Operation(summary = "List all rooms in a hotel")
    public ResponseEntity<List<RoomDto>> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(roomService.getRoomsByHotel(hotelId));
    }

    @GetMapping("/available")
    @Operation(summary = "Find available rooms for a hotel, optionally filtered by category and guests")
    public ResponseEntity<List<RoomDto>> getAvailable(
            @RequestParam Long hotelId,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Integer guests) {
        return ResponseEntity.ok(roomService.getAvailableRooms(hotelId, categoryId, guests));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get room details by ID")
    public ResponseEntity<RoomDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.getRoomById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Add a new room")
    public ResponseEntity<RoomDto> create(@Valid @RequestBody RoomRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(roomService.createRoom(request));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Update room availability status")
    public ResponseEntity<RoomDto> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        RoomStatus status = RoomStatus.valueOf(body.get("status").toUpperCase());
        return ResponseEntity.ok(roomService.updateRoomStatus(id, status));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Delete a room")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return ResponseEntity.ok(Map.of("message", "Room deleted"));
    }
}
