package com.travair.flightbooking.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;
    private String method;
    private String status;
    
    // Razorpay payment details
    private String razorpayPaymentId;
    private String razorpayOrderId;
    private String razorpaySignature;
} 