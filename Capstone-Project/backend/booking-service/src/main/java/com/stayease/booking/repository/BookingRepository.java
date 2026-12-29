package com.stayease.booking.repository;

import com.stayease.booking.entity.Booking;
import com.stayease.booking.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Booking> findByHotelIdOrderByCreatedAtDesc(Long hotelId);
    List<Booking> findAllByOrderByCreatedAtDesc();
    Optional<Booking> findByBookingReference(String bookingReference);

    @Query("SELECT b FROM Booking b WHERE b.roomId = :roomId " +
           "AND b.status IN :activeStatuses " +
           "AND b.checkInDate < :checkOut AND b.checkOutDate > :checkIn")
    List<Booking> findOverlappingBookings(
            @Param("roomId") Long roomId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut,
            @Param("activeStatuses") Collection<BookingStatus> activeStatuses);

    @Query("SELECT DISTINCT b.roomId FROM Booking b WHERE b.hotelId = :hotelId " +
           "AND b.status IN :activeStatuses " +
           "AND b.checkInDate < :checkOut AND b.checkOutDate > :checkIn")
    List<Long> findUnavailableRoomIds(
            @Param("hotelId") Long hotelId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut,
            @Param("activeStatuses") Collection<BookingStatus> activeStatuses);
}
