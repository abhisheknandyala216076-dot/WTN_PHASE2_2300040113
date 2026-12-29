package com.stayease.payment.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.payment.client.BookingClient;
import com.stayease.payment.dto.PaymentRequest;
import com.stayease.payment.entity.Payment;
import com.stayease.payment.entity.PaymentTxStatus;
import com.stayease.payment.exception.ConflictException;
import com.stayease.payment.exception.ResourceNotFoundException;
import com.stayease.payment.repository.PaymentRepository;
import com.stayease.payment.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentService {

    public static final String PAYMENT_EVENTS_TOPIC = "payment-events";

    private final PaymentRepository paymentRepository;
    private final BookingClient bookingClient;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    @Transactional
    public Payment processPayment(PaymentRequest req, UserPrincipal principal) {
        paymentRepository.findByBookingId(req.getBookingId()).ifPresent(existing -> {
            if (existing.getStatus() == PaymentTxStatus.COMPLETED) {
                throw new ConflictException("Booking " + req.getBookingReference() + " has already been paid");
            }
        });

        String shortId = UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
        String txRef = "TXN-" + shortId;
        String invoiceNo = "INV-" + LocalDate.now().getYear() + "-" + shortId.substring(0, 6);

        Payment payment = Payment.builder()
                .bookingId(req.getBookingId())
                .bookingReference(req.getBookingReference())
                .userId(principal.getId())
                .guestEmail(principal.getEmail())
                .hotelName(req.getHotelName())
                .amount(req.getAmount())
                .currency("INR")
                .paymentMethod(req.getPaymentMethod())
                .transactionRef(txRef)
                .invoiceNumber(invoiceNo)
                .status(PaymentTxStatus.COMPLETED)
                .build();

        Payment saved = paymentRepository.save(payment);
        log.info("Payment completed: txRef={} invoice={} amount={}", txRef, invoiceNo, saved.getAmount());

        // Synchronous idempotent confirmation so UI immediately reflects CONFIRMED even without Kafka
        try {
            bookingClient.confirmBooking(saved.getBookingId());
        } catch (Exception ex) {
            log.warn("Direct Feign confirmation failed (will rely on Kafka): {}", ex.getMessage());
        }

        // Asynchronous Kafka event for NotificationService and BookingService
        publishPaymentEvent("PAYMENT_COMPLETED", saved);
        return saved;
    }

    public List<Payment> getMyPayments(Long userId) {
        return paymentRepository.findByUserIdOrderByPaidAtDesc(userId);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAllByOrderByPaidAtDesc();
    }

    public Payment getByBookingId(Long bookingId) {
        return paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("No payment found for booking id: " + bookingId));
    }

    @Transactional
    public Payment refundPayment(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found with id: " + id));
        if (payment.getStatus() == PaymentTxStatus.REFUNDED) {
            return payment;
        }
        payment.setStatus(PaymentTxStatus.REFUNDED);
        payment.setRefundedAt(LocalDateTime.now());
        Payment saved = paymentRepository.save(payment);
        log.info("Refunded payment id={} invoice={}", saved.getId(), saved.getInvoiceNumber());
        publishPaymentEvent("PAYMENT_REFUNDED", saved);
        return saved;
    }

    private void publishPaymentEvent(String eventType, Payment payment) {
        try {
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("eventType", eventType);
            payload.put("paymentId", payment.getId());
            payload.put("bookingId", payment.getBookingId());
            payload.put("bookingReference", payment.getBookingReference());
            payload.put("userId", payment.getUserId());
            payload.put("guestEmail", payment.getGuestEmail());
            payload.put("hotelName", payment.getHotelName());
            payload.put("amount", payment.getAmount());
            payload.put("currency", payment.getCurrency());
            payload.put("paymentMethod", payment.getPaymentMethod().name());
            payload.put("transactionRef", payment.getTransactionRef());
            payload.put("invoiceNumber", payment.getInvoiceNumber());
            payload.put("status", payment.getStatus().name());
            kafkaTemplate.send(PAYMENT_EVENTS_TOPIC, payment.getTransactionRef(), objectMapper.writeValueAsString(payload));
            log.info("Published {} event for txRef={}", eventType, payment.getTransactionRef());
        } catch (Exception ex) {
            log.warn("Could not publish Kafka payment event (non-fatal): {}", ex.getMessage());
        }
    }
}
