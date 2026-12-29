package com.stayease.booking.client;

import lombok.Data;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "hotel-service")
public interface HotelClient {

    @GetMapping("/api/hotels/{id}")
    HotelSummary getHotelById(@PathVariable("id") Long id);

    @Data
    class HotelSummary {
        private Long id;
        private String name;
        private String city;
        private Long managerId;
    }
}
