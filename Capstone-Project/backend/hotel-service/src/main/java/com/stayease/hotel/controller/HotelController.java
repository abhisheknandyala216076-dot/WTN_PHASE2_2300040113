package com.stayease.hotel.controller;

import com.stayease.hotel.dto.HotelDto;
import com.stayease.hotel.dto.HotelRequest;
import com.stayease.hotel.security.UserPrincipal;
import com.stayease.hotel.service.HotelService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
@Tag(name = "Hotels", description = "Hotel registration, management, and search")
public class HotelController {

    private final HotelService hotelService;

    @GetMapping
    @Operation(summary = "Search and filter active hotels")
    public ResponseEntity<List<HotelDto>> searchHotels(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) Integer minStars,
            @RequestParam(required = false) String amenity,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false, defaultValue = "rating") String sortBy) {
        return ResponseEntity.ok(hotelService.searchHotels(city, q, minStars, amenity, maxPrice, sortBy));
    }

    @GetMapping("/cities")
    @Operation(summary = "Get distinct cities with active hotels")
    public ResponseEntity<List<String>> getCities() {
        return ResponseEntity.ok(hotelService.getCities());
    }

    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Get hotels managed by the logged-in user")
    public ResponseEntity<List<HotelDto>> getMyHotels(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(hotelService.getHotelsByManager(principal.getId()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get hotel details by ID")
    public ResponseEntity<HotelDto> getHotelById(@PathVariable Long id) {
        return ResponseEntity.ok(hotelService.getHotelById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Register a new hotel")
    public ResponseEntity<HotelDto> createHotel(
            @Valid @RequestBody HotelRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hotelService.createHotel(request, principal));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Update hotel details")
    public ResponseEntity<HotelDto> updateHotel(
            @PathVariable Long id,
            @Valid @RequestBody HotelRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(hotelService.updateHotel(id, request, principal));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('HOTEL_MANAGER', 'ADMIN')")
    @Operation(summary = "Deactivate a hotel")
    public ResponseEntity<Map<String, String>> deleteHotel(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        hotelService.deleteHotel(id, principal);
        return ResponseEntity.ok(Map.of("message", "Hotel removed successfully"));
    }
}
