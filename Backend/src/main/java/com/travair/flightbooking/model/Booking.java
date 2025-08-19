package com.travair.flightbooking.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private Flight flight;

    @OneToOne(cascade = CascadeType.ALL)
    private Passenger passenger;

    @OneToOne(cascade = CascadeType.ALL)
    private Payment payment;

    private String bookingDate;
    private String status;
}
