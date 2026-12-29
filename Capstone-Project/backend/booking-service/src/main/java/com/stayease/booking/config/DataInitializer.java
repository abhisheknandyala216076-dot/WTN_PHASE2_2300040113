package com.stayease.booking.config;

import com.stayease.booking.entity.Booking;
import com.stayease.booking.entity.BookingStatus;
import com.stayease.booking.entity.PaymentStatus;
import com.stayease.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final BookingRepository bookingRepository;

    @Override
    public void run(String... args) {
        if (bookingRepository.count() > 0) return;

        LocalDate today = LocalDate.now();
        bookingRepository.saveAll(List.of(
                Booking.builder()
                        .bookingReference("SE-2026-GOA101")
                        .userId(4L).guestName("Rohan Kulkarni").guestEmail("customer@stayease.com").guestPhone("+91 98200 33004")
                        .hotelId(1L).hotelName("The Azure Courtyard Goa").hotelCity("Goa")
                        .roomId(3L).roomNumber("201").categoryId(2L).categoryName("Ocean Breeze Suite")
                        .checkInDate(today.minusDays(14)).checkOutDate(today.minusDays(12)).nights(2).guests(2)
                        .pricePerNight(BigDecimal.valueOf(11500)).subtotal(BigDecimal.valueOf(23000))
                        .taxAmount(BigDecimal.valueOf(4140)).totalAmount(BigDecimal.valueOf(27140))
                        .status(BookingStatus.CHECKED_OUT).paymentStatus(PaymentStatus.PAID)
                        .checkedInAt(LocalDateTime.now().minusDays(14)).checkedOutAt(LocalDateTime.now().minusDays(12))
                        .specialRequests("High floor with sea breeze balcony")
                        .build(),
                Booking.builder()
                        .bookingReference("SE-2026-JPR204")
                        .userId(4L).guestName("Rohan Kulkarni").guestEmail("customer@stayease.com").guestPhone("+91 98200 33004")
                        .hotelId(2L).hotelName("Haveli Amer Heritage").hotelCity("Jaipur")
                        .roomId(7L).roomNumber("101").categoryId(4L).categoryName("Heritage Deluxe Room")
                        .checkInDate(today.plusDays(5)).checkOutDate(today.plusDays(7)).nights(2).guests(2)
                        .pricePerNight(BigDecimal.valueOf(5900)).subtotal(BigDecimal.valueOf(11800))
                        .taxAmount(BigDecimal.valueOf(1416)).totalAmount(BigDecimal.valueOf(13216))
                        .status(BookingStatus.CONFIRMED).paymentStatus(PaymentStatus.PAID)
                        .specialRequests("Airport pickup requested")
                        .build(),
                Booking.builder()
                        .bookingReference("SE-2026-UDP309")
                        .userId(5L).guestName("Meera Iyer").guestEmail("meera@stayease.com").guestPhone("+91 98200 33005")
                        .hotelId(3L).hotelName("Pichola Lakehouse Retreat").hotelCity("Udaipur")
                        .roomId(15L).roomNumber("201").categoryId(8L).categoryName("Pichola Balcony Suite")
                        .checkInDate(today.minusDays(1)).checkOutDate(today.plusDays(2)).nights(3).guests(2)
                        .pricePerNight(BigDecimal.valueOf(13200)).subtotal(BigDecimal.valueOf(39600))
                        .taxAmount(BigDecimal.valueOf(7128)).totalAmount(BigDecimal.valueOf(46728))
                        .status(BookingStatus.CHECKED_IN).paymentStatus(PaymentStatus.PAID)
                        .checkedInAt(LocalDateTime.now().minusDays(1))
                        .specialRequests("Vegetarian breakfast preferred")
                        .build(),
                Booking.builder()
                        .bookingReference("SE-2026-MNL412")
                        .userId(5L).guestName("Meera Iyer").guestEmail("meera@stayease.com").guestPhone("+91 98200 33005")
                        .hotelId(6L).hotelName("Cedar Pine Chalet Manali").hotelCity("Manali")
                        .roomId(33L).roomNumber("201").categoryId(17L).categoryName("Snow Peak Attic Suite")
                        .checkInDate(today.minusDays(30)).checkOutDate(today.minusDays(28)).nights(2).guests(2)
                        .pricePerNight(BigDecimal.valueOf(7600)).subtotal(BigDecimal.valueOf(15200))
                        .taxAmount(BigDecimal.valueOf(2736)).totalAmount(BigDecimal.valueOf(17936))
                        .status(BookingStatus.CHECKED_OUT).paymentStatus(PaymentStatus.PAID)
                        .checkedInAt(LocalDateTime.now().minusDays(30)).checkedOutAt(LocalDateTime.now().minusDays(28))
                        .build()
        ));
        log.info("Seeded {} sample bookings in booking_db", bookingRepository.count());
    }
}
