package com.travair.flightbooking.controller;

import com.travair.flightbooking.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(origins = "http://localhost:5173")
public class EmailTestController {

    @Autowired
    private EmailService emailService;

    @PostMapping("/email")
    public ResponseEntity<?> testEmail(@RequestParam String email) {
        try {
            System.out.println("Testing email to: " + email);
            emailService.sendWelcomeEmail(email, "Test User");
            return ResponseEntity.ok().body("Email sent successfully to " + email);
        } catch (Exception e) {
            System.err.println("Email test failed: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Email failed: " + e.getMessage());
        }
    }
}
