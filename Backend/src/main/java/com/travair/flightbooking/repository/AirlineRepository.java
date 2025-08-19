package com.travair.flightbooking.repository;

import com.travair.flightbooking.model.Airline;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AirlineRepository extends JpaRepository<Airline, Long> {
}