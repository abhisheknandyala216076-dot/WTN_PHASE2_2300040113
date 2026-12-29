package com.stayease.payment.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stayease.payment.client.BookingClient;
import com.stayease.payment.dto.PaymentRequest;
import com.stayease.payment.entity.Payment;
import com.stayease.payment.entity.PaymentMethod;
import com.stayease.payment.entity.PaymentTxStatus;
import com.stayease.payment.exception.ConflictException;
import com.stayease.payment.repository.PaymentRepository;
import com.stayease.payment.security.UserPrincipal;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock private PaymentRepository paymentRepository;
    @Mock private BookingClient bookingClient;
    @Mock private KafkaTemplate<String, String> kafkaTemplate;
    @Spy private ObjectMapper objectMapper = new ObjectMapper();
    @InjectMocks private PaymentService paymentService;

    private final UserPrincipal customer = new UserPrincipal(4L, "customer@stayease.com", "Rohan", "CUSTOMER");

    @Test
    void processPayment_success_generatesInvoiceConfirmsBookingAndEmitsEvent() {
        PaymentRequest req = new PaymentRequest();
        req.setBookingId(12L);
        req.setBookingReference("SE-2026-XYZ123");
        req.setHotelName("Haveli Amer Heritage");
        req.setAmount(BigDecimal.valueOf(13216));
        req.setPaymentMethod(PaymentMethod.UPI);

        when(paymentRepository.findByBookingId(12L)).thenReturn(Optional.empty());
        when(paymentRepository.save(any(Payment.class))).thenAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setId(50L);
            return p;
        });

        Payment saved = paymentService.processPayment(req, customer);

        assertThat(saved.getTransactionRef()).startsWith("TXN-");
        assertThat(saved.getInvoiceNumber()).startsWith("INV-");
        assertThat(saved.getStatus()).isEqualTo(PaymentTxStatus.COMPLETED);
        verify(bookingClient).confirmBooking(12L);
        verify(kafkaTemplate).send(eq("payment-events"), anyString(), anyString());
    }

    @Test
    void processPayment_alreadyPaid_throwsConflict() {
        PaymentRequest req = new PaymentRequest();
        req.setBookingId(12L);
        req.setBookingReference("SE-2026-XYZ123");
        req.setAmount(BigDecimal.valueOf(1000));
        req.setPaymentMethod(PaymentMethod.CARD);

        when(paymentRepository.findByBookingId(12L))
                .thenReturn(Optional.of(Payment.builder().status(PaymentTxStatus.COMPLETED).build()));

        assertThatThrownBy(() -> paymentService.processPayment(req, customer))
                .isInstanceOf(ConflictException.class);
        verify(paymentRepository, never()).save(any());
    }
}
