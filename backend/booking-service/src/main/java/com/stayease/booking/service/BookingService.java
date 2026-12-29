package com.stayease.booking.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.booking.client.HotelClient;
import com.stayease.booking.client.RoomClient;
import com.stayease.booking.dto.BookingRequest;
import com.stayease.booking.entity.Booking;
import com.stayease.booking.entity.BookingStatus;
import com.stayease.booking.entity.PaymentStatus;
import com.stayease.booking.exception.BadRequestException;
import com.stayease.booking.exception.ConflictException;
import com.stayease.booking.exception.ResourceNotFoundException;
import com.stayease.booking.repository.BookingRepository;
import com.stayease.booking.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class BookingService {

    public static final String BOOKING_EVENTS_TOPIC = "booking-events";

    private static final List<BookingStatus> ACTIVE_STATUSES = List.of(
            BookingStatus.PENDING, BookingStatus.CONFIRMED, BookingStatus.CHECKED_IN
    );

    private final BookingRepository bookingRepository;
    private final HotelClient hotelClient;
    private final RoomClient roomClient;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    public List<Long> getUnavailableRoomIds(Long hotelId, LocalDate checkIn, LocalDate checkOut) {
        if (!checkOut.isAfter(checkIn)) {
            throw new BadRequestException("Check-out date must be after check-in date");
        }
        return bookingRepository.findUnavailableRoomIds(hotelId, checkIn, checkOut, ACTIVE_STATUSES);
    }

    @Transactional
    public Booking createBooking(BookingRequest req, UserPrincipal principal) {
        if (!req.getCheckOutDate().isAfter(req.getCheckInDate())) {
            throw new BadRequestException("Check-out date must be after check-in date");
        }
        if (req.getCheckInDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Check-in date cannot be in the past");
        }

        // Prevent double-booking for overlapping date range
        List<Booking> overlaps = bookingRepository.findOverlappingBookings(
                req.getRoomId(), req.getCheckInDate(), req.getCheckOutDate(), ACTIVE_STATUSES);
        if (!overlaps.isEmpty()) {
            throw new ConflictException("Selected room is already reserved for the chosen dates");
        }

        HotelClient.HotelSummary hotel = hotelClient.getHotelById(req.getHotelId());
        RoomClient.RoomSummary room = roomClient.getRoomById(req.getRoomId());

        if (room.getMaxOccupancy() != null && req.getGuests() > room.getMaxOccupancy()) {
            throw new BadRequestException("Room supports a maximum of " + room.getMaxOccupancy() + " guests");
        }

        long nightsLong = ChronoUnit.DAYS.between(req.getCheckInDate(), req.getCheckOutDate());
        int nights = (int) Math.max(1, nightsLong);

        BigDecimal pricePerNight = room.getPricePerNight();
        BigDecimal subtotal = pricePerNight.multiply(BigDecimal.valueOf(nights)).setScale(2, RoundingMode.HALF_UP);
        // Indian GST slab: 12% for <= ₹7,500/night, 18% for > ₹7,500/night
        BigDecimal taxRate = pricePerNight.compareTo(BigDecimal.valueOf(7500)) > 0
                ? new BigDecimal("0.18")
                : new BigDecimal("0.12");
        BigDecimal taxAmount = subtotal.multiply(taxRate).setScale(2, RoundingMode.HALF_UP);
        BigDecimal totalAmount = subtotal.add(taxAmount).setScale(2, RoundingMode.HALF_UP);

        String reference = "SE-" + LocalDate.now().getYear() + "-" +
                UUID.randomUUID().toString().substring(0, 6).toUpperCase();

        Booking booking = Booking.builder()
                .bookingReference(reference)
                .userId(principal.getId())
                .guestName(req.getGuestName() != null && !req.getGuestName().isBlank() ? req.getGuestName() : principal.getFullName())
                .guestEmail(req.getGuestEmail() != null && !req.getGuestEmail().isBlank() ? req.getGuestEmail() : principal.getEmail())
                .guestPhone(req.getGuestPhone())
                .hotelId(hotel.getId())
                .hotelName(hotel.getName())
                .hotelCity(hotel.getCity())
                .roomId(room.getId())
                .roomNumber(room.getRoomNumber())
                .categoryId(room.getCategoryId())
                .categoryName(room.getCategoryName())
                .checkInDate(req.getCheckInDate())
                .checkOutDate(req.getCheckOutDate())
                .nights(nights)
                .guests(req.getGuests())
                .pricePerNight(pricePerNight)
                .subtotal(subtotal)
                .taxAmount(taxAmount)
                .totalAmount(totalAmount)
                .specialRequests(req.getSpecialRequests())
                .status(BookingStatus.PENDING)
                .paymentStatus(PaymentStatus.UNPAID)
                .build();

        Booking saved = bookingRepository.save(booking);
        log.info("Created booking ref={} hotel='{}' room={} nights={} total={}",
                saved.getBookingReference(), saved.getHotelName(), saved.getRoomNumber(), nights, totalAmount);

        publishBookingEvent("BOOKING_CREATED", saved);
        return saved;
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Booking> getBookingsByHotel(Long hotelId) {
        return bookingRepository.findByHotelIdOrderByCreatedAtDesc(hotelId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc();
    }

    public Booking getBookingById(Long id, UserPrincipal principal) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
        if ("CUSTOMER".equals(principal.getRole()) && !booking.getUserId().equals(principal.getId())) {
            throw new AccessDeniedException("You can only view your own bookings");
        }
        return booking;
    }

    @Transactional
    public Booking markBookingPaidAndConfirmed(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            return booking;
        }
        booking.setPaymentStatus(PaymentStatus.PAID);
        if (booking.getStatus() == BookingStatus.PENDING) {
            booking.setStatus(BookingStatus.CONFIRMED);
        }
        Booking saved = bookingRepository.save(booking);
        publishBookingEvent("BOOKING_CONFIRMED", saved);
        return saved;
    }

    @Transactional
    public Booking markBookingRefunded(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + bookingId));
        booking.setPaymentStatus(PaymentStatus.REFUNDED);
        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking checkIn(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
        if (booking.getStatus() != BookingStatus.CONFIRMED) {
            throw new BadRequestException("Only confirmed bookings can be checked in (current: " + booking.getStatus() + ")");
        }
        booking.setStatus(BookingStatus.CHECKED_IN);
        booking.setCheckedInAt(LocalDateTime.now());
        Booking saved = bookingRepository.save(booking);
        tryUpdateRoomStatus(booking.getRoomId(), "OCCUPIED");
        publishBookingEvent("CHECKED_IN", saved);
        return saved;
    }

    @Transactional
    public Booking checkOut(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
        if (booking.getStatus() != BookingStatus.CHECKED_IN) {
            throw new BadRequestException("Only checked-in bookings can be checked out (current: " + booking.getStatus() + ")");
        }
        booking.setStatus(BookingStatus.CHECKED_OUT);
        booking.setCheckedOutAt(LocalDateTime.now());
        Booking saved = bookingRepository.save(booking);
        tryUpdateRoomStatus(booking.getRoomId(), "AVAILABLE");
        publishBookingEvent("CHECKED_OUT", saved);
        return saved;
    }

    @Transactional
    public Booking cancelBooking(Long id, UserPrincipal principal) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
        if ("CUSTOMER".equals(principal.getRole()) && !booking.getUserId().equals(principal.getId())) {
            throw new AccessDeniedException("You can only cancel your own bookings");
        }
        if (booking.getStatus() == BookingStatus.CHECKED_IN || booking.getStatus() == BookingStatus.CHECKED_OUT) {
            throw new BadRequestException("Cannot cancel a booking that is already " + booking.getStatus());
        }
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            return booking;
        }
        booking.setStatus(BookingStatus.CANCELLED);
        Booking saved = bookingRepository.save(booking);
        tryUpdateRoomStatus(booking.getRoomId(), "AVAILABLE");
        publishBookingEvent("BOOKING_CANCELLED", saved);
        return saved;
    }

    private void tryUpdateRoomStatus(Long roomId, String status) {
        try {
            roomClient.updateRoomStatus(roomId, Map.of("status", status));
        } catch (Exception ex) {
            log.warn("Could not sync room {} status to {}: {}", roomId, status, ex.getMessage());
        }
    }

    private void publishBookingEvent(String eventType, Booking booking) {
        try {
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("eventType", eventType);
            payload.put("bookingId", booking.getId());
            payload.put("bookingReference", booking.getBookingReference());
            payload.put("userId", booking.getUserId());
            payload.put("guestName", booking.getGuestName());
            payload.put("guestEmail", booking.getGuestEmail());
            payload.put("hotelId", booking.getHotelId());
            payload.put("hotelName", booking.getHotelName());
            payload.put("roomNumber", booking.getRoomNumber());
            payload.put("categoryName", booking.getCategoryName());
            payload.put("checkInDate", booking.getCheckInDate().toString());
            payload.put("checkOutDate", booking.getCheckOutDate().toString());
            payload.put("nights", booking.getNights());
            payload.put("totalAmount", booking.getTotalAmount());
            payload.put("status", booking.getStatus().name());
            kafkaTemplate.send(BOOKING_EVENTS_TOPIC, booking.getBookingReference(), objectMapper.writeValueAsString(payload));
            log.info("Published {} event for bookingRef={}", eventType, booking.getBookingReference());
        } catch (Exception ex) {
            log.warn("Could not publish Kafka booking event (non-fatal): {}", ex.getMessage());
        }
    }
}
