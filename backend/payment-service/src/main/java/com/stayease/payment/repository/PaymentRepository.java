package com.stayease.payment.repository;

import com.stayease.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByUserIdOrderByPaidAtDesc(Long userId);
    List<Payment> findAllByOrderByPaidAtDesc();
    Optional<Payment> findByBookingId(Long bookingId);
}
