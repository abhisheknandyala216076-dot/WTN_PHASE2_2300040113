package com.stayease.booking.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.booking.service.BookingService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class PaymentEventConsumer {

    private final BookingService bookingService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "payment-events", groupId = "booking-service-group")
    public void handlePaymentEvent(String message) {
        try {
            JsonNode node = objectMapper.readTree(message);
            String eventType = node.has("eventType") ? node.get("eventType").asText() : "";
            if (!node.has("bookingId")) return;
            long bookingId = node.get("bookingId").asLong();

            if ("PAYMENT_COMPLETED".equals(eventType)) {
                bookingService.markBookingPaidAndConfirmed(bookingId);
                log.info("Confirmed bookingId={} from Kafka PAYMENT_COMPLETED event", bookingId);
            } else if ("PAYMENT_REFUNDED".equals(eventType)) {
                bookingService.markBookingRefunded(bookingId);
                log.info("Marked bookingId={} REFUNDED from Kafka PAYMENT_REFUNDED event", bookingId);
            }
        } catch (Exception ex) {
            log.error("Failed to process payment-events message in booking-service: {}", message, ex);
        }
    }
}
