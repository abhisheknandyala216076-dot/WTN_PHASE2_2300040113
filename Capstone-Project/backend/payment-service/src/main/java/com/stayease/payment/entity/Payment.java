package com.stayease.payment.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long bookingId;

    @Column(nullable = false, length = 30)
    private String bookingReference;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false, length = 150)
    private String guestEmail;

    @Column(length = 150)
    private String hotelName;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Column(nullable = false, length = 10)
    @Builder.Default
    private String currency = "INR";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 25)
    private PaymentMethod paymentMethod;

    @Column(nullable = false, unique = true, length = 40)
    private String transactionRef;

    @Column(nullable = false, unique = true, length = 40)
    private String invoiceNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 25)
    @Builder.Default
    private PaymentTxStatus status = PaymentTxStatus.COMPLETED;

    @Column(nullable = false, updatable = false)
    private LocalDateTime paidAt;

    private LocalDateTime refundedAt;

    @PrePersist
    protected void onCreate() {
        this.paidAt = LocalDateTime.now();
        if (this.currency == null) this.currency = "INR";
    }
}
