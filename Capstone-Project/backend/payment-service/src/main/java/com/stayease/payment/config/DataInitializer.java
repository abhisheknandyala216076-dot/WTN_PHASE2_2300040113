package com.stayease.payment.config;

import com.stayease.payment.entity.Payment;
import com.stayease.payment.entity.PaymentMethod;
import com.stayease.payment.entity.PaymentTxStatus;
import com.stayease.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final PaymentRepository paymentRepository;

    @Override
    public void run(String... args) {
        if (paymentRepository.count() > 0) return;
        paymentRepository.saveAll(List.of(
                Payment.builder()
                        .bookingId(1L).bookingReference("SE-2026-GOA101").userId(4L).guestEmail("customer@stayease.com")
                        .hotelName("The Azure Courtyard Goa").amount(BigDecimal.valueOf(27140)).currency("INR")
                        .paymentMethod(PaymentMethod.CARD).transactionRef("TXN-SEED1001").invoiceNumber("INV-2026-GOA101")
                        .status(PaymentTxStatus.COMPLETED).build(),
                Payment.builder()
                        .bookingId(2L).bookingReference("SE-2026-JPR204").userId(4L).guestEmail("customer@stayease.com")
                        .hotelName("Haveli Amer Heritage").amount(BigDecimal.valueOf(13216)).currency("INR")
                        .paymentMethod(PaymentMethod.UPI).transactionRef("TXN-SEED1002").invoiceNumber("INV-2026-JPR204")
                        .status(PaymentTxStatus.COMPLETED).build(),
                Payment.builder()
                        .bookingId(3L).bookingReference("SE-2026-UDP309").userId(5L).guestEmail("meera@stayease.com")
                        .hotelName("Pichola Lakehouse Retreat").amount(BigDecimal.valueOf(46728)).currency("INR")
                        .paymentMethod(PaymentMethod.NET_BANKING).transactionRef("TXN-SEED1003").invoiceNumber("INV-2026-UDP309")
                        .status(PaymentTxStatus.COMPLETED).build(),
                Payment.builder()
                        .bookingId(4L).bookingReference("SE-2026-MNL412").userId(5L).guestEmail("meera@stayease.com")
                        .hotelName("Cedar Pine Chalet Manali").amount(BigDecimal.valueOf(17936)).currency("INR")
                        .paymentMethod(PaymentMethod.CARD).transactionRef("TXN-SEED1004").invoiceNumber("INV-2026-MNL412")
                        .status(PaymentTxStatus.COMPLETED).build()
        ));
        log.info("Seeded {} payment invoices in payment_db", paymentRepository.count());
    }
}
