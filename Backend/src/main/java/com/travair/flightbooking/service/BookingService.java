package com.travair.flightbooking.service;

import com.travair.flightbooking.model.Booking;
import com.travair.flightbooking.model.Flight;
import com.travair.flightbooking.repository.BookingRepository;
import com.travair.flightbooking.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;


    @Autowired
    private FlightRepository flightRepository;

 

    public Booking save(Booking booking) {
        Flight flight = flightRepository.findById(booking.getFlight().getId())
                .orElseThrow(() -> new RuntimeException("Flight not found"));
        if (flight.getSeatsAvailable() <= 0) {
            throw new RuntimeException("No seats available");
        }
        flight.setSeatsAvailable(flight.getSeatsAvailable() - 1);
        flightRepository.save(flight);

        // Save the booking
        Booking savedBooking = bookingRepository.save(booking);

        // Temporarily disabled email sending to fix compilation
        System.out.println("Booking created successfully. Email sending is temporarily disabled.");
        /*
        try {
            User user = userRepository.findById(booking.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
                
            Map<String, Object> bookingDetails = new HashMap<>();
            bookingDetails.put("bookingNumber", savedBooking.getBookingNumber());
            bookingDetails.put("flightNumber", savedBooking.getFlight().getFlightNumber());
            bookingDetails.put("departureAirport", savedBooking.getFlight().getDepartureAirport().getName());
            bookingDetails.put("departureCode", savedBooking.getFlight().getDepartureAirport().getCode());
            bookingDetails.put("arrivalAirport", savedBooking.getFlight().getArrivalAirport().getName());
            bookingDetails.put("arrivalCode", savedBooking.getFlight().getArrivalAirport().getCode());
            bookingDetails.put("departureDate", savedBooking.getFlight().getDepartureTime().toLocalDate().toString());
            bookingDetails.put("departureTime", savedBooking.getFlight().getDepartureTime().toLocalTime().toString());
            bookingDetails.put("arrivalTime", savedBooking.getFlight().getArrivalTime().toLocalTime().toString());
            bookingDetails.put("passengerName", savedBooking.getPassenger().getFirstName() + " " + savedBooking.getPassenger().getLastName());
            bookingDetails.put("totalAmount", String.format("%.2f", savedBooking.getTotalAmount()));

            emailService.sendBookingConfirmation(
                user.getEmail(),
                user.getName(),
                bookingDetails
            );
        } catch (Exception e) {
            System.err.println("Failed to send booking confirmation email: " + e.getMessage());
        }
        */

        return savedBooking;
    }

    public List<Booking> getAll() {
        return bookingRepository.findAll();
    }

    public Booking getById(Long id) {
        return bookingRepository.findById(id).orElse(null);
    }

    public void delete(Long id) {
        bookingRepository.deleteById(id);
    }
}
