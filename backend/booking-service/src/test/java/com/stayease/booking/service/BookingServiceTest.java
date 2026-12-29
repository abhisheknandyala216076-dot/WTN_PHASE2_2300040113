package com.stayease.booking.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.booking.client.HotelClient;
import com.stayease.booking.client.RoomClient;
import com.stayease.booking.dto.BookingRequest;
import com.stayease.booking.entity.Booking;
import com.stayease.booking.entity.BookingStatus;
import com.stayease.booking.exception.BadRequestException;
import com.stayease.booking.exception.ConflictException;
import com.stayease.booking.repository.BookingRepository;
import com.stayease.booking.security.UserPrincipal;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @Mock private BookingRepository bookingRepository;
    @Mock private HotelClient hotelClient;
    @Mock private RoomClient roomClient;
    @Mock private KafkaTemplate<String, String> kafkaTemplate;
    @Spy private ObjectMapper objectMapper = new ObjectMapper();
    @InjectMocks private BookingService bookingService;

    private final UserPrincipal customer = new UserPrincipal(4L, "customer@stayease.com", "Rohan", "CUSTOMER");

    @Test
    void createBooking_twoNightsLuxuryRoom_calculates18PercentGstAndPublishesKafka() {
        BookingRequest req = new BookingRequest();
        req.setHotelId(1L);
        req.setRoomId(3L);
        req.setCheckInDate(LocalDate.now().plusDays(3));
        req.setCheckOutDate(LocalDate.now().plusDays(5));
        req.setGuests(2);

        HotelClient.HotelSummary hotel = new HotelClient.HotelSummary();
        hotel.setId(1L); hotel.setName("The Azure Courtyard Goa"); hotel.setCity("Goa");

        RoomClient.RoomSummary room = new RoomClient.RoomSummary();
        room.setId(3L); room.setHotelId(1L); room.setCategoryId(2L);
        room.setCategoryName("Ocean Breeze Suite"); room.setRoomNumber("201");
        room.setPricePerNight(BigDecimal.valueOf(10000)); room.setMaxOccupancy(3);

        when(bookingRepository.findOverlappingBookings(eq(3L), any(), any(), anyList())).thenReturn(Collections.emptyList());
        when(hotelClient.getHotelById(1L)).thenReturn(hotel);
        when(roomClient.getRoomById(3L)).thenReturn(room);
        when(bookingRepository.save(any(Booking.class))).thenAnswer(inv -> {
            Booking b = inv.getArgument(0);
            b.setId(100L);
            return b;
        });

        Booking result = bookingService.createBooking(req, customer);

        assertThat(result.getNights()).isEqualTo(2);
        assertThat(result.getSubtotal()).isEqualByComparingTo("20000.00");
        assertThat(result.getTaxAmount()).isEqualByComparingTo("3600.00");
        assertThat(result.getTotalAmount()).isEqualByComparingTo("23600.00");
        assertThat(result.getStatus()).isEqualTo(BookingStatus.PENDING);
        verify(kafkaTemplate).send(eq("booking-events"), anyString(), anyString());
    }

    @Test
    void createBooking_overlappingDates_throwsConflict() {
        BookingRequest req = new BookingRequest();
        req.setHotelId(1L); req.setRoomId(3L);
        req.setCheckInDate(LocalDate.now().plusDays(2));
        req.setCheckOutDate(LocalDate.now().plusDays(4));
        req.setGuests(2);

        when(bookingRepository.findOverlappingBookings(eq(3L), any(), any(), anyList()))
                .thenReturn(List.of(Booking.builder().id(99L).build()));

        assertThatThrownBy(() -> bookingService.createBooking(req, customer))
                .isInstanceOf(ConflictException.class);
        verify(bookingRepository, never()).save(any());
    }

    @Test
    void createBooking_invalidDateOrder_throwsBadRequest() {
        BookingRequest req = new BookingRequest();
        req.setHotelId(1L); req.setRoomId(3L);
        req.setCheckInDate(LocalDate.now().plusDays(5));
        req.setCheckOutDate(LocalDate.now().plusDays(3));
        req.setGuests(1);

        assertThatThrownBy(() -> bookingService.createBooking(req, customer))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("after check-in");
    }

    @Test
    void checkIn_confirmedBooking_setsCheckedInAndMarksRoomOccupied() {
        Booking booking = Booking.builder()
                .id(1L).bookingReference("SE-2026-ABC123").roomId(3L).roomNumber("201")
                .hotelId(1L).hotelName("Azure").userId(4L).guestName("Rohan").guestEmail("r@e.com")
                .checkInDate(LocalDate.now()).checkOutDate(LocalDate.now().plusDays(2))
                .nights(2).totalAmount(BigDecimal.valueOf(12000)).status(BookingStatus.CONFIRMED).build();

        when(bookingRepository.findById(1L)).thenReturn(Optional.of(booking));
        when(bookingRepository.save(any(Booking.class))).thenAnswer(inv -> inv.getArgument(0));

        Booking res = bookingService.checkIn(1L);
        assertThat(res.getStatus()).isEqualTo(BookingStatus.CHECKED_IN);
        assertThat(res.getCheckedInAt()).isNotNull();
        verify(roomClient).updateRoomStatus(eq(3L), argThat(m -> "OCCUPIED".equals(m.get("status"))));
    }
}
