package com.stayease.hotel.service;

import com.stayease.hotel.dto.HotelDto;
import com.stayease.hotel.dto.HotelRequest;
import com.stayease.hotel.entity.Hotel;
import com.stayease.hotel.exception.ResourceNotFoundException;
import com.stayease.hotel.repository.HotelRepository;
import com.stayease.hotel.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Stream;

@Slf4j
@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;

    public List<HotelDto> searchHotels(String city, String q, Integer minStars, String amenity,
                                       BigDecimal maxPrice, String sortBy) {
        Stream<Hotel> stream = hotelRepository.findByActiveTrue().stream();

        if (city != null && !city.isBlank()) {
            String cityLower = city.trim().toLowerCase();
            stream = stream.filter(h -> h.getCity() != null && h.getCity().toLowerCase().contains(cityLower));
        }
        if (q != null && !q.isBlank()) {
            String qLower = q.trim().toLowerCase();
            stream = stream.filter(h ->
                    (h.getName() != null && h.getName().toLowerCase().contains(qLower)) ||
                    (h.getCity() != null && h.getCity().toLowerCase().contains(qLower)) ||
                    (h.getDescription() != null && h.getDescription().toLowerCase().contains(qLower))
            );
        }
        if (minStars != null) {
            stream = stream.filter(h -> h.getStarRating() >= minStars);
        }
        if (amenity != null && !amenity.isBlank()) {
            String amenityLower = amenity.trim().toLowerCase();
            stream = stream.filter(h -> h.getAmenities() != null && h.getAmenities().toLowerCase().contains(amenityLower));
        }
        if (maxPrice != null) {
            stream = stream.filter(h -> h.getMinPricePerNight() != null && h.getMinPricePerNight().compareTo(maxPrice) <= 0);
        }

        Comparator<Hotel> comparator = switch (sortBy != null ? sortBy : "rating") {
            case "price_asc" -> Comparator.comparing(h -> h.getMinPricePerNight() != null ? h.getMinPricePerNight() : BigDecimal.valueOf(999999));
            case "price_desc" -> Comparator.comparing((Hotel h) -> h.getMinPricePerNight() != null ? h.getMinPricePerNight() : BigDecimal.ZERO).reversed();
            case "stars" -> Comparator.comparing(Hotel::getStarRating).reversed();
            default -> Comparator.comparing(Hotel::getAverageRating).reversed().thenComparing(Hotel::getReviewCount, Comparator.reverseOrder());
        };

        return stream.sorted(comparator).map(HotelDto::fromEntity).toList();
    }

    public List<String> getCities() {
        return hotelRepository.findDistinctCities();
    }

    public HotelDto getHotelById(Long id) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id: " + id));
        return HotelDto.fromEntity(hotel);
    }

    public List<HotelDto> getHotelsByManager(Long managerId) {
        return hotelRepository.findByManagerId(managerId).stream()
                .map(HotelDto::fromEntity)
                .toList();
    }

    @Transactional
    public HotelDto createHotel(HotelRequest request, UserPrincipal principal) {
        Long ownerId = ("ADMIN".equals(principal.getRole()) && request.getManagerId() != null)
                ? request.getManagerId()
                : principal.getId();

        Hotel hotel = Hotel.builder()
                .name(request.getName().trim())
                .city(request.getCity().trim())
                .state(request.getState())
                .address(request.getAddress().trim())
                .description(request.getDescription())
                .starRating(request.getStarRating())
                .minPricePerNight(request.getMinPricePerNight() != null ? request.getMinPricePerNight() : BigDecimal.valueOf(3500))
                .imageUrl(request.getImageUrl())
                .galleryUrls(joinCsv(request.getGalleryUrls()))
                .amenities(joinCsv(request.getAmenities()))
                .checkInTime(request.getCheckInTime() != null ? request.getCheckInTime() : "14:00")
                .checkOutTime(request.getCheckOutTime() != null ? request.getCheckOutTime() : "11:00")
                .phone(request.getPhone())
                .email(request.getEmail())
                .managerId(ownerId)
                .active(true)
                .averageRating(0.0)
                .reviewCount(0)
                .build();

        Hotel saved = hotelRepository.save(hotel);
        log.info("Created hotel id={} name='{}' by managerId={}", saved.getId(), saved.getName(), ownerId);
        return HotelDto.fromEntity(saved);
    }

    @Transactional
    public HotelDto updateHotel(Long id, HotelRequest request, UserPrincipal principal) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id: " + id));
        verifyOwnership(hotel, principal);

        hotel.setName(request.getName().trim());
        hotel.setCity(request.getCity().trim());
        hotel.setState(request.getState());
        hotel.setAddress(request.getAddress().trim());
        hotel.setDescription(request.getDescription());
        hotel.setStarRating(request.getStarRating());
        if (request.getMinPricePerNight() != null) hotel.setMinPricePerNight(request.getMinPricePerNight());
        if (request.getImageUrl() != null) hotel.setImageUrl(request.getImageUrl());
        if (request.getGalleryUrls() != null) hotel.setGalleryUrls(joinCsv(request.getGalleryUrls()));
        if (request.getAmenities() != null) hotel.setAmenities(joinCsv(request.getAmenities()));
        if (request.getCheckInTime() != null) hotel.setCheckInTime(request.getCheckInTime());
        if (request.getCheckOutTime() != null) hotel.setCheckOutTime(request.getCheckOutTime());
        hotel.setPhone(request.getPhone());
        hotel.setEmail(request.getEmail());

        return HotelDto.fromEntity(hotelRepository.save(hotel));
    }

    @Transactional
    public void deleteHotel(Long id, UserPrincipal principal) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id: " + id));
        verifyOwnership(hotel, principal);
        hotel.setActive(false);
        hotelRepository.save(hotel);
        log.info("Deactivated hotel id={}", id);
    }

    @Transactional
    public void updateRating(Long hotelId, double averageRating, int reviewCount) {
        hotelRepository.findById(hotelId).ifPresent(hotel -> {
            hotel.setAverageRating(Math.round(averageRating * 10.0) / 10.0);
            hotel.setReviewCount(reviewCount);
            hotelRepository.save(hotel);
            log.info("Updated rating for hotelId={} -> avg={} count={}", hotelId, hotel.getAverageRating(), reviewCount);
        });
    }

    private void verifyOwnership(Hotel hotel, UserPrincipal principal) {
        if (!"ADMIN".equals(principal.getRole()) && !hotel.getManagerId().equals(principal.getId())) {
            throw new AccessDeniedException("You can only modify hotels that you manage");
        }
    }

    private String joinCsv(List<String> list) {
        if (list == null || list.isEmpty()) return "";
        return String.join(", ", list.stream().map(String::trim).filter(s -> !s.isEmpty()).toList());
    }
}
