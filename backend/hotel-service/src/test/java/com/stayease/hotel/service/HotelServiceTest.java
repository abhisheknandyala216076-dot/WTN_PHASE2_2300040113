package com.stayease.hotel.service;

import com.stayease.hotel.dto.HotelDto;
import com.stayease.hotel.dto.HotelRequest;
import com.stayease.hotel.entity.Hotel;
import com.stayease.hotel.repository.HotelRepository;
import com.stayease.hotel.security.UserPrincipal;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.access.AccessDeniedException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class HotelServiceTest {

    @Mock private HotelRepository hotelRepository;
    @InjectMocks private HotelService hotelService;

    @Test
    void searchHotels_filtersByCityAndMinStars() {
        Hotel goa = Hotel.builder().id(1L).name("Azure Goa").city("Goa").starRating(5)
                .averageRating(4.8).reviewCount(5).minPricePerNight(BigDecimal.valueOf(6800))
                .amenities("Free Wi-Fi, Pool").active(true).managerId(2L).build();
        Hotel jaipur = Hotel.builder().id(2L).name("Budget Inn").city("Jaipur").starRating(3)
                .averageRating(4.0).reviewCount(2).minPricePerNight(BigDecimal.valueOf(2500))
                .amenities("Free Wi-Fi").active(true).managerId(2L).build();

        when(hotelRepository.findByActiveTrue()).thenReturn(List.of(goa, jaipur));

        List<HotelDto> results = hotelService.searchHotels("Goa", null, 4, "Pool", BigDecimal.valueOf(8000), "rating");
        assertThat(results).hasSize(1);
        assertThat(results.get(0).getName()).isEqualTo("Azure Goa");
    }

    @Test
    void updateHotel_nonOwnerManager_throwsAccessDenied() {
        Hotel existing = Hotel.builder().id(1L).name("Owned by Manager 2").managerId(2L).active(true).build();
        when(hotelRepository.findById(1L)).thenReturn(Optional.of(existing));

        HotelRequest req = new HotelRequest();
        req.setName("Hack Attempt");
        req.setCity("Goa");
        req.setAddress("Road");
        req.setStarRating(5);

        UserPrincipal otherManager = new UserPrincipal(99L, "other@stayease.com", "Other", "HOTEL_MANAGER");

        assertThatThrownBy(() -> hotelService.updateHotel(1L, req, otherManager))
                .isInstanceOf(AccessDeniedException.class);
        verify(hotelRepository, never()).save(any());
    }
}
