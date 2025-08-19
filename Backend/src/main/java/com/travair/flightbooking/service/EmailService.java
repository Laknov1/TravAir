package com.travair.flightbooking.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;
import org.springframework.beans.factory.annotation.Value;
import jakarta.mail.internet.MimeMessage;
import java.util.Map;

@Service
public class EmailService {
    
    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private TemplateEngine templateEngine;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Value("${app.base-url:http://localhost:3000}")
    private String baseUrl;

    @Value("${app.emails.enabled:true}")
    private boolean emailsEnabled;

    public void sendEmail(String to, String subject, String templateName, Map<String, Object> variables) {
        if (!emailsEnabled) {
            System.out.println("[EmailService] Emails are disabled by configuration (app.emails.enabled=false). Skipping send to: " + to + ", subject: " + subject);
            return;
        }
        try {
            System.out.println("Attempting to send email to: " + to);
            System.out.println("Using SMTP configuration from application.properties");
            
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            Context context = new Context();
            context.setVariables(variables);
            String htmlContent = templateEngine.process("emails/" + templateName, context);
            
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
       
            System.out.println("Sending email...");
            mailSender.send(message);
            System.out.println("Email sent successfully to: " + to);
            
        } catch (Exception e) {
            System.err.println("Error sending email to " + to);
            System.err.println("Error details: " + e.getMessage());
            e.printStackTrace();
            if (e.getCause() != null) {
                System.err.println("Root cause: " + e.getCause().getMessage());
            }
            throw new RuntimeException("Failed to send email: " + e.getMessage(), e);
        }
    }

    public void sendWelcomeEmail(String email, String name) {
        Map<String, Object> variables = Map.of(
            "name", name,
            "loginUrl", baseUrl + "/login"
        );
        sendEmail(email, "Welcome to TravAir - Your Account is Ready!", "welcome-email", variables);
    }

    public void sendBookingConfirmation(String email, String name, Map<String, Object> bookingDetails) {
        Map<String, Object> variables = Map.of(
            "name", name,
            "bookingDetails", bookingDetails,
            "dashboardUrl", baseUrl + "/bookings"
        );
        sendEmail(email, "Your Flight Booking Confirmation - TravAir", "booking-confirmation", variables);
    }
}
