package com.stayease.hotel.kafka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.hotel.service.HotelService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class ReviewEventConsumer {

    private final HotelService hotelService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "review-events", groupId = "hotel-service-group")
    public void handleReviewEvent(String message) {
        try {
            JsonNode node = objectMapper.readTree(message);
            if (node.has("hotelId") && node.has("averageRating") && node.has("reviewCount")) {
                long hotelId = node.get("hotelId").asLong();
                double avg = node.get("averageRating").asDouble();
                int count = node.get("reviewCount").asInt();
                hotelService.updateRating(hotelId, avg, count);
            }
        } catch (Exception ex) {
            log.error("Failed to process review-events message in hotel-service: {}", message, ex);
        }
    }
}
