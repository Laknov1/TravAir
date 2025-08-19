package com.travair.flightbooking.service;

import com.travair.flightbooking.model.Airline;
import com.travair.flightbooking.repository.AirlineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AirlineService {
    @Autowired
    private AirlineRepository airlineRepository;

    public Airline save(Airline airline) {
        return airlineRepository.save(airline);
    }

    public List<Airline> getAll() {
        return airlineRepository.findAll();
    }

    public Optional<Airline> getById(Long id) {
        return airlineRepository.findById(id);
    }

    public void delete(Long id) {
        airlineRepository.deleteById(id);
    }
}