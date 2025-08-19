package com.travair.flightbooking.service;

import com.travair.flightbooking.model.Flight;
import com.travair.flightbooking.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FlightService {

    @Autowired
    private FlightRepository flightRepository;

    public Flight save(Flight flight) {
        return flightRepository.save(flight);
    }

    public List<Flight> getAll() {
        return flightRepository.findAll();
    }

    public Flight getById(Long id) {
        return flightRepository.findById(id).orElse(null);
    }

    public void delete(Long id) {
        flightRepository.deleteById(id);
    }
}
