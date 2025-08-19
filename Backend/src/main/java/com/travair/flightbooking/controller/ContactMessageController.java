package com.travair.flightbooking.controller;

import com.travair.flightbooking.model.ContactMessage;
import com.travair.flightbooking.service.ContactMessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact-messages")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactMessageController {
    @Autowired
    private ContactMessageService contactMessageService;

    @PostMapping
    public ContactMessage submitMessage(@RequestBody ContactMessage message) {
        return contactMessageService.saveMessage(message);
    }

    @GetMapping
    public List<ContactMessage> getAllMessages() {
        return contactMessageService.getAllMessages();
    }
}