package com.stayease.review.controller;

import com.stayease.review.dto.RatingSummaryDto;
import com.stayease.review.dto.ReviewRequest;
import com.stayease.review.entity.Review;
import com.stayease.review.security.UserPrincipal;
import com.stayease.review.service.ReviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
@Tag(name = "Reviews", description = "Customer reviews and ratings")
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping("/hotel/{hotelId}")
    @Operation(summary = "Get all reviews for a hotel")
    public ResponseEntity<List<Review>> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(reviewService.getReviewsByHotel(hotelId));
    }

    @GetMapping("/hotel/{hotelId}/summary")
    @Operation(summary = "Get rating summary and distribution for a hotel")
    public ResponseEntity<RatingSummaryDto> getSummary(@PathVariable Long hotelId) {
        return ResponseEntity.ok(reviewService.getRatingSummary(hotelId));
    }

    @GetMapping("/my")
    @Operation(summary = "Get reviews written by the logged-in user")
    public ResponseEntity<List<Review>> getMyReviews(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(reviewService.getReviewsByUser(principal.getId()));
    }

    @PostMapping
    @Operation(summary = "Submit a new review")
    public ResponseEntity<Review> create(
            @Valid @RequestBody ReviewRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reviewService.createReview(request, principal));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a review (owner or Admin)")
    public ResponseEntity<Map<String, String>> delete(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        reviewService.deleteReview(id, principal);
        return ResponseEntity.ok(Map.of("message", "Review deleted"));
    }
}
