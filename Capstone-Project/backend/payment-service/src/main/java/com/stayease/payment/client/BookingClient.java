package com.stayease.payment.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@FeignClient(name = "booking-service")
public interface BookingClient {
    @PostMapping("/api/bookings/{id}/confirm")
    void confirmBooking(@PathVariable("id") Long id);
}
