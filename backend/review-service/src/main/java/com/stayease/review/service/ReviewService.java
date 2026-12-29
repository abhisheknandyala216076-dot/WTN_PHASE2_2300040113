package com.stayease.review.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.review.dto.RatingSummaryDto;
import com.stayease.review.dto.ReviewRequest;
import com.stayease.review.entity.Review;
import com.stayease.review.exception.ResourceNotFoundException;
import com.stayease.review.repository.ReviewRepository;
import com.stayease.review.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class ReviewService {

    public static final String REVIEW_EVENTS_TOPIC = "review-events";

    private final ReviewRepository reviewRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    public List<Review> getReviewsByHotel(Long hotelId) {
        return reviewRepository.findByHotelIdOrderByCreatedAtDesc(hotelId);
    }

    public List<Review> getReviewsByUser(Long userId) {
        return reviewRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public RatingSummaryDto getRatingSummary(Long hotelId) {
        List<Review> reviews = reviewRepository.findByHotelIdOrderByCreatedAtDesc(hotelId);
        double avg = reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
        Map<Integer, Long> dist = new LinkedHashMap<>();
        for (int star = 5; star >= 1; star--) {
            int s = star;
            dist.put(star, reviews.stream().filter(r -> r.getRating() == s).count());
        }
        return RatingSummaryDto.builder()
                .hotelId(hotelId)
                .averageRating(Math.round(avg * 10.0) / 10.0)
                .totalReviews(reviews.size())
                .distribution(dist)
                .build();
    }

    @Transactional
    public Review createReview(ReviewRequest request, UserPrincipal principal) {
        Review review = Review.builder()
                .hotelId(request.getHotelId())
                .bookingId(request.getBookingId())
                .userId(principal.getId())
                .userName(principal.getFullName() != null ? principal.getFullName() : principal.getEmail())
                .rating(request.getRating())
                .title(request.getTitle())
                .comment(request.getComment().trim())
                .build();

        Review saved = reviewRepository.save(review);
        publishReviewEvent("REVIEW_CREATED", saved);
        return saved;
    }

    @Transactional
    public void deleteReview(Long id, UserPrincipal principal) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + id));
        if (!"ADMIN".equals(principal.getRole()) && !review.getUserId().equals(principal.getId())) {
            throw new AccessDeniedException("You can only delete your own reviews");
        }
        reviewRepository.delete(review);
        publishReviewEvent("REVIEW_DELETED", review);
    }

    private void publishReviewEvent(String eventType, Review review) {
        try {
            RatingSummaryDto summary = getRatingSummary(review.getHotelId());
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("eventType", eventType);
            payload.put("reviewId", review.getId());
            payload.put("hotelId", review.getHotelId());
            payload.put("userId", review.getUserId());
            payload.put("userName", review.getUserName());
            payload.put("rating", review.getRating());
            payload.put("averageRating", summary.getAverageRating());
            payload.put("reviewCount", summary.getTotalReviews());
            kafkaTemplate.send(REVIEW_EVENTS_TOPIC, String.valueOf(review.getHotelId()), objectMapper.writeValueAsString(payload));
            log.info("Published {} event for hotelId={}", eventType, review.getHotelId());
        } catch (Exception ex) {
            log.warn("Could not publish Kafka review event (non-fatal): {}", ex.getMessage());
        }
    }
}
