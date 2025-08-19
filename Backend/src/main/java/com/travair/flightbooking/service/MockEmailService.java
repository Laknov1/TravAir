package com.travair.flightbooking.service;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import java.util.Map;

@Service
@Profile("dev") 
public class MockEmailService {

    public void sendEmail(String to, String subject, String templateName, Map<String, Object> variables) {
        System.out.println("=== MOCK EMAIL SERVICE ===");
        System.out.println("To: " + to);
        System.out.println("Subject: " + subject);
        System.out.println("Template: " + templateName);
        System.out.println("Variables: " + variables);
        System.out.println("Email would be sent successfully in production!");
        System.out.println("===========================");
    }

    public void sendWelcomeEmail(String email, String name) {
        Map<String, Object> variables = Map.of(
            "name", name,
            "loginUrl", "http://localhost:3000/login"
        );
        sendEmail(email, "Welcome to TravAir - Your Account is Ready!", "welcome-email", variables);
    }

    public void sendBookingConfirmation(String email, String name, Map<String, Object> bookingDetails) {
        Map<String, Object> variables = Map.of(
            "name", name,
            "bookingDetails", bookingDetails,
            "dashboardUrl", "http://localhost:3000/bookings"
        );
        sendEmail(email, "Your Flight Booking Confirmation - TravAir", "booking-confirmation", variables);
    }
}
