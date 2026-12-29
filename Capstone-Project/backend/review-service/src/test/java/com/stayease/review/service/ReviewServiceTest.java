package com.stayease.review.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.review.dto.RatingSummaryDto;
import com.stayease.review.entity.Review;
import com.stayease.review.repository.ReviewRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ReviewServiceTest {

    @Mock private ReviewRepository reviewRepository;
    @Mock private KafkaTemplate<String, String> kafkaTemplate;
    @Spy private ObjectMapper objectMapper = new ObjectMapper();
    @InjectMocks private ReviewService reviewService;

    @Test
    void getRatingSummary_computesAverageAndStarDistribution() {
        when(reviewRepository.findByHotelIdOrderByCreatedAtDesc(1L)).thenReturn(List.of(
                Review.builder().rating(5).build(),
                Review.builder().rating(5).build(),
                Review.builder().rating(4).build()
        ));

        RatingSummaryDto summary = reviewService.getRatingSummary(1L);

        assertThat(summary.getTotalReviews()).isEqualTo(3);
        assertThat(summary.getAverageRating()).isEqualTo(4.7);
        assertThat(summary.getDistribution().get(5)).isEqualTo(2L);
        assertThat(summary.getDistribution().get(4)).isEqualTo(1L);
        assertThat(summary.getDistribution().get(1)).isEqualTo(0L);
    }
}
