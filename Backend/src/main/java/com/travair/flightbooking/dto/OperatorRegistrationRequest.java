package com.travair.flightbooking.dto;

import lombok.Data;

@Data
public class OperatorRegistrationRequest {
    private String name;
    private String email;
    private String password;
    private Long airlineId;
}