package com.stayease.room.repository;

import com.stayease.room.entity.Room;
import com.stayease.room.entity.RoomStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByHotelId(Long hotelId);
    List<Room> findByCategoryId(Long categoryId);
    List<Room> findByHotelIdAndStatus(Long hotelId, RoomStatus status);
    boolean existsByHotelIdAndRoomNumber(Long hotelId, String roomNumber);
    long countByCategoryId(Long categoryId);
    long countByCategoryIdAndStatus(Long categoryId, RoomStatus status);
}
