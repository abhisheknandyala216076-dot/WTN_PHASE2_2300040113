package com.stayease.notification.config;

import com.stayease.notification.entity.Notification;
import com.stayease.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final NotificationRepository notificationRepository;

    @Override
    public void run(String... args) {
        if (notificationRepository.count() > 0) return;
        notificationRepository.saveAll(List.of(
                Notification.builder()
                        .userId(4L).recipientEmail("customer@stayease.com").type("BOOKING_CONFIRMED")
                        .title("Reservation Confirmed! — SE-2026-JPR204")
                        .message("Your stay at Haveli Amer Heritage (Room 101, Heritage Deluxe Room) is confirmed. We look forward to welcoming you!")
                        .referenceId("SE-2026-JPR204").channel("EMAIL_AND_INAPP").isRead(false).build(),
                Notification.builder()
                        .userId(4L).recipientEmail("customer@stayease.com").type("PAYMENT_COMPLETED")
                        .title("Payment Receipt — INV-2026-JPR204")
                        .message("Payment of ₹13,216 received via UPI for Haveli Amer Heritage. Invoice INV-2026-JPR204 is available in My Bookings.")
                        .referenceId("INV-2026-JPR204").channel("EMAIL_AND_INAPP").isRead(false).build(),
                Notification.builder()
                        .userId(4L).recipientEmail("customer@stayease.com").type("CHECKED_OUT")
                        .title("Checked Out — Thank You!")
                        .message("Thank you for staying at The Azure Courtyard Goa (SE-2026-GOA101). We hope to host you again soon.")
                        .referenceId("SE-2026-GOA101").channel("EMAIL_AND_INAPP").isRead(true).build()
        ));
        log.info("Seeded {} notifications in notification_db", notificationRepository.count());
    }
}
