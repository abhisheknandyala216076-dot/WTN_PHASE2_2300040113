package com.stayease.room.controller;

import com.stayease.room.dto.RoomCategoryDto;
import com.stayease.room.dto.RoomCategoryRequest;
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
@RequestMapping("/api/room-categories")
@RequiredArgsConstructor
@Tag(name = "Room Categories", description = "Manage hotel room categories and rates")
public class RoomCategoryController {

    private final RoomService roomService;

    @GetMapping("/hotel/{hotelId}")
    @Operation(summary = "List active room categories for a hotel")
    public ResponseEntity<List<RoomCategoryDto>> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(roomService.getCategoriesByHotel(hotelId));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get room category details")
    public ResponseEntity<RoomCategoryDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.getCategoryById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Create a room category")
    public ResponseEntity<RoomCategoryDto> create(@Valid @RequestBody RoomCategoryRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(roomService.createCategory(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Update a room category")
    public ResponseEntity<RoomCategoryDto> update(@PathVariable Long id, @Valid @RequestBody RoomCategoryRequest request) {
        return ResponseEntity.ok(roomService.updateCategory(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Deactivate a room category")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        roomService.deleteCategory(id);
        return ResponseEntity.ok(Map.of("message", "Room category removed"));
    }
}
