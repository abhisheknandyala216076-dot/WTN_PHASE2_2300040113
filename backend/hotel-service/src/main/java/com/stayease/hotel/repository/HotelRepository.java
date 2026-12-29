package com.stayease.hotel.repository;

import com.stayease.hotel.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
    List<Hotel> findByActiveTrue();
    List<Hotel> findByManagerId(Long managerId);

    @Query("SELECT DISTINCT h.city FROM Hotel h WHERE h.active = true ORDER BY h.city ASC")
    List<String> findDistinctCities();
}
