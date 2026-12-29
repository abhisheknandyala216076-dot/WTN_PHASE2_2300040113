package com.stayease.notification.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.notification.entity.Notification;
import com.stayease.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class NotificationEventConsumer {

    private final NotificationRepository notificationRepository;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "booking-events", groupId = "notification-service-group")
    public void onBookingEvent(String payload) {
        try {
            JsonNode n = objectMapper.readTree(payload);
            String eventType = n.path("eventType").asText("BOOKING_UPDATE");
            long userId = n.path("userId").asLong(0);
            String email = n.path("guestEmail").asText("");
            String ref = n.path("bookingReference").asText("");
            String hotel = n.path("hotelName").asText("Hotel");
            String checkIn = n.path("checkInDate").asText("");
            String checkOut = n.path("checkOutDate").asText("");
            String room = n.path("roomNumber").asText("");

            String title;
            String message;
            switch (eventType) {
                case "BOOKING_CREATED" -> {
                    title = "Reservation Initiated — " + ref;
                    message = "Your room reservation at " + hotel + " (Room " + room + ") for " + checkIn + " to " + checkOut + " is awaiting payment confirmation.";
                }
                case "BOOKING_CONFIRMED" -> {
                    title = "Reservation Confirmed! — " + ref;
                    message = "We're delighted to welcome you to " + hotel + "! Room " + room + " is confirmed from " + checkIn + " to " + checkOut + ".";
                }
                case "CHECKED_IN" -> {
                    title = "Checked In — Enjoy Your Stay!";
                    message = "You have checked in to Room " + room + " at " + hotel + ". Have a wonderful stay! (" + ref + ")";
                }
                case "CHECKED_OUT" -> {
                    title = "Checked Out — Thank You!";
                    message = "Thank you for staying at " + hotel + ". We hope you had a memorable visit. Feel free to leave a review! (" + ref + ")";
                }
                case "BOOKING_CANCELLED" -> {
                    title = "Reservation Cancelled — " + ref;
                    message = "Your reservation at " + hotel + " (" + checkIn + " to " + checkOut + ") has been cancelled.";
                }
                default -> {
                    title = "Booking Update — " + ref;
                    message = "Status updated for your booking at " + hotel + ".";
                }
            }

            if (userId > 0) {
                Notification saved = notificationRepository.save(Notification.builder()
                        .userId(userId)
                        .recipientEmail(email)
                        .type(eventType)
                        .title(title)
                        .message(message)
                        .referenceId(ref)
                        .channel("EMAIL_AND_INAPP")
                        .isRead(false)
                        .build());
                log.info("Stored booking notification id={} type={} for userId={}", saved.getId(), eventType, userId);
            }
        } catch (Exception ex) {
            log.error("Failed to consume booking-events payload: {}", payload, ex);
        }
    }

    @KafkaListener(topics = "payment-events", groupId = "notification-service-group")
    public void onPaymentEvent(String payload) {
        try {
            JsonNode n = objectMapper.readTree(payload);
            String eventType = n.path("eventType").asText("PAYMENT_UPDATE");
            long userId = n.path("userId").asLong(0);
            String email = n.path("guestEmail").asText("");
            String invoice = n.path("invoiceNumber").asText("");
            String amount = n.path("amount").asText("0");
            String method = n.path("paymentMethod").asText("");
            String hotel = n.path("hotelName").asText("your stay");

            String title = "PAYMENT_REFUNDED".equals(eventType)
                    ? "Refund Processed — " + invoice
                    : "Payment Receipt — " + invoice;
            String message = "PAYMENT_REFUNDED".equals(eventType)
                    ? "A refund of ₹" + amount + " for " + hotel + " has been initiated to your original " + method + " method."
                    : "Payment of ₹" + amount + " received via " + method + " for " + hotel + ". Invoice " + invoice + " is ready.";

            if (userId > 0) {
                notificationRepository.save(Notification.builder()
                        .userId(userId)
                        .recipientEmail(email)
                        .type(eventType)
                        .title(title)
                        .message(message)
                        .referenceId(invoice)
                        .channel("EMAIL_AND_INAPP")
                        .isRead(false)
                        .build());
                log.info("Stored payment notification type={} invoice={} for userId={}", eventType, invoice, userId);
            }
        } catch (Exception ex) {
            log.error("Failed to consume payment-events payload: {}", payload, ex);
        }
    }

    @KafkaListener(topics = "review-events", groupId = "notification-service-group")
    public void onReviewEvent(String payload) {
        try {
            JsonNode n = objectMapper.readTree(payload);
            String eventType = n.path("eventType").asText("");
            if (!"REVIEW_CREATED".equals(eventType)) return;

            long userId = n.path("userId").asLong(0);
            int rating = n.path("rating").asInt(5);
            if (userId > 0) {
                notificationRepository.save(Notification.builder()
                        .userId(userId)
                        .type(eventType)
                        .title("Thank You for Your Review!")
                        .message("Your " + rating + "-star review has been published and helps fellow travellers discover great stays.")
                        .referenceId("HOTEL-" + n.path("hotelId").asText(""))
                        .channel("INAPP")
                        .isRead(false)
                        .build());
            }
        } catch (Exception ex) {
            log.error("Failed to consume review-events payload: {}", payload, ex);
        }
    }
}
