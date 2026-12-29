package com.stayease.review.config;

import com.stayease.review.entity.Review;
import com.stayease.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ReviewRepository reviewRepository;

    @Override
    public void run(String... args) {
        if (reviewRepository.count() > 0) return;
        reviewRepository.saveAll(List.of(
                Review.builder().hotelId(1L).userId(4L).userName("Rohan Kulkarni").rating(5)
                        .title("Coastal perfection").comment("Waking up to the sound of waves and Portuguese courtyard breezes was unforgettable. Staff arranged our sunset cruise seamlessly.").build(),
                Review.builder().hotelId(1L).userId(5L).userName("Meera Iyer").rating(5)
                        .title("Immaculate pool & breakfast").comment("The infinity pool overlooking the palms and the Goan breakfast spread exceeded every expectation. Will definitely return!").build(),
                Review.builder().hotelId(2L).userId(4L).userName("Rohan Kulkarni").rating(5)
                        .title("Royal hospitality").comment("Stunning carved sandstone interiors and an incredible rooftop dinner under the stars with Amber Fort glowing in the distance.").build(),
                Review.builder().hotelId(2L).userId(5L).userName("Meera Iyer").rating(5)
                        .title("A timeless heritage stay").comment("Every corner feels like a living museum yet with modern comfort. Impeccable check-in and warm staff.").build(),
                Review.builder().hotelId(3L).userId(4L).userName("Rohan Kulkarni").rating(5)
                        .title("Magical lake views").comment("Watching sunrise reflect across Lake Pichola from our balcony suite was genuinely breathtaking.").build(),
                Review.builder().hotelId(4L).userId(5L).userName("Meera Iyer").rating(4)
                        .title("Best address on Marine Drive").comment("Great location for business meetings near Nariman Point, super clean rooms and fast Wi-Fi.").build(),
                Review.builder().hotelId(5L).userId(4L).userName("Rohan Kulkarni").rating(5)
                        .title("Ideal for a workation").comment("Loved the specialty coffee bar, sunlit atrium desk space, and walkable Indiranagar neighborhood.").build(),
                Review.builder().hotelId(6L).userId(5L).userName("Meera Iyer").rating(5)
                        .title("Cozy mountain escape").comment("Sitting by the cedar fireplace after a snowy orchard walk was pure serenity. Delicious Himachali dinner too.").build()
        ));
        log.info("Seeded {} customer reviews in review_db", reviewRepository.count());
    }
}
