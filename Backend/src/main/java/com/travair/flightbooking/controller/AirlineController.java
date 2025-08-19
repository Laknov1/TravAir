package com.travair.flightbooking.controller;

import com.travair.flightbooking.model.Airline;
import com.travair.flightbooking.service.AirlineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/airlines")
@CrossOrigin(origins = "http://localhost:5173")
public class AirlineController {
    @Autowired
    private AirlineService airlineService;

    @GetMapping
    public List<Airline> getAll() {
        return airlineService.getAll();
    }

    @GetMapping("/{id}")
    public Optional<Airline> getById(@PathVariable Long id) {
        return airlineService.getById(id);
    }

    @PostMapping
    public Airline create(@RequestBody Airline airline) {
        return airlineService.save(airline);
    }

    @PutMapping("/{id}")
    public Airline update(@PathVariable Long id, @RequestBody Airline airline) {
        airline.setId(id);
        return airlineService.save(airline);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        airlineService.delete(id);
    }
}