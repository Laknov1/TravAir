package com.travair.flightbooking.service;

import com.travair.flightbooking.model.Passenger;
import com.travair.flightbooking.repository.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PassengerService {

    @Autowired
    private PassengerRepository passengerRepository;

    public Passenger save(Passenger passenger) {
        return passengerRepository.save(passenger);
    }

    public List<Passenger> getAll() {
        return passengerRepository.findAll();
    }

    public Passenger getById(Long id) {
        return passengerRepository.findById(id).orElse(null);
    }

    public void delete(Long id) {
        passengerRepository.deleteById(id);
    }
} 