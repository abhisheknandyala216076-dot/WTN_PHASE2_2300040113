package com.stayease.room.service;

import com.stayease.room.dto.*;
import com.stayease.room.entity.Room;
import com.stayease.room.entity.RoomCategory;
import com.stayease.room.entity.RoomStatus;
import com.stayease.room.exception.ConflictException;
import com.stayease.room.exception.ResourceNotFoundException;
import com.stayease.room.repository.RoomCategoryRepository;
import com.stayease.room.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomCategoryRepository categoryRepository;
    private final RoomRepository roomRepository;

    // --- Categories ---

    public List<RoomCategoryDto> getCategoriesByHotel(Long hotelId) {
        return categoryRepository.findByHotelIdAndActiveTrue(hotelId).stream()
                .map(c -> RoomCategoryDto.fromEntity(
                        c,
                        roomRepository.countByCategoryId(c.getId()),
                        roomRepository.countByCategoryIdAndStatus(c.getId(), RoomStatus.AVAILABLE)
                ))
                .toList();
    }

    public RoomCategoryDto getCategoryById(Long id) {
        RoomCategory c = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room category not found with id: " + id));
        return RoomCategoryDto.fromEntity(
                c,
                roomRepository.countByCategoryId(c.getId()),
                roomRepository.countByCategoryIdAndStatus(c.getId(), RoomStatus.AVAILABLE)
        );
    }

    @Transactional
    public RoomCategoryDto createCategory(RoomCategoryRequest req) {
        RoomCategory c = RoomCategory.builder()
                .hotelId(req.getHotelId())
                .name(req.getName().trim())
                .description(req.getDescription())
                .pricePerNight(req.getPricePerNight())
                .maxOccupancy(req.getMaxOccupancy())
                .bedType(req.getBedType())
                .areaSqFt(req.getAreaSqFt())
                .amenities(req.getAmenities() != null ? String.join(", ", req.getAmenities()) : "")
                .imageUrl(req.getImageUrl())
                .active(true)
                .build();
        RoomCategory saved = categoryRepository.save(c);
        log.info("Created room category id={} '{}' for hotelId={}", saved.getId(), saved.getName(), saved.getHotelId());
        return RoomCategoryDto.fromEntity(saved, 0, 0);
    }

    @Transactional
    public RoomCategoryDto updateCategory(Long id, RoomCategoryRequest req) {
        RoomCategory c = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room category not found with id: " + id));
        c.setName(req.getName().trim());
        c.setDescription(req.getDescription());
        c.setPricePerNight(req.getPricePerNight());
        c.setMaxOccupancy(req.getMaxOccupancy());
        c.setBedType(req.getBedType());
        c.setAreaSqFt(req.getAreaSqFt());
        if (req.getAmenities() != null) c.setAmenities(String.join(", ", req.getAmenities()));
        if (req.getImageUrl() != null) c.setImageUrl(req.getImageUrl());
        RoomCategory saved = categoryRepository.save(c);
        return RoomCategoryDto.fromEntity(
                saved,
                roomRepository.countByCategoryId(saved.getId()),
                roomRepository.countByCategoryIdAndStatus(saved.getId(), RoomStatus.AVAILABLE)
        );
    }

    @Transactional
    public void deleteCategory(Long id) {
        RoomCategory c = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room category not found with id: " + id));
        c.setActive(false);
        categoryRepository.save(c);
    }

    // --- Rooms ---

    public List<RoomDto> getRoomsByHotel(Long hotelId) {
        return roomRepository.findByHotelId(hotelId).stream().map(RoomDto::fromEntity).toList();
    }

    public List<RoomDto> getAvailableRooms(Long hotelId, Long categoryId, Integer guests) {
        return roomRepository.findByHotelIdAndStatus(hotelId, RoomStatus.AVAILABLE).stream()
                .filter(r -> r.getCategory() != null && Boolean.TRUE.equals(r.getCategory().getActive()))
                .filter(r -> categoryId == null || r.getCategory().getId().equals(categoryId))
                .filter(r -> guests == null || r.getCategory().getMaxOccupancy() >= guests)
                .map(RoomDto::fromEntity)
                .toList();
    }

    public RoomDto getRoomById(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
        return RoomDto.fromEntity(room);
    }

    @Transactional
    public RoomDto createRoom(RoomRequest req) {
        if (roomRepository.existsByHotelIdAndRoomNumber(req.getHotelId(), req.getRoomNumber().trim())) {
            throw new ConflictException("Room number " + req.getRoomNumber() + " already exists in this hotel");
        }
        RoomCategory category = categoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Room category not found with id: " + req.getCategoryId()));
        Room room = Room.builder()
                .hotelId(req.getHotelId())
                .category(category)
                .roomNumber(req.getRoomNumber().trim())
                .floor(req.getFloor() != null ? req.getFloor() : 1)
                .status(req.getStatus() != null ? req.getStatus() : RoomStatus.AVAILABLE)
                .build();
        Room saved = roomRepository.save(room);
        log.info("Created room id={} #{} in hotelId={}", saved.getId(), saved.getRoomNumber(), saved.getHotelId());
        return RoomDto.fromEntity(saved);
    }

    @Transactional
    public RoomDto updateRoomStatus(Long id, RoomStatus status) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
        room.setStatus(status);
        log.info("Updated room id={} status -> {}", id, status);
        return RoomDto.fromEntity(roomRepository.save(room));
    }

    @Transactional
    public void deleteRoom(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
        roomRepository.delete(room);
    }
}
