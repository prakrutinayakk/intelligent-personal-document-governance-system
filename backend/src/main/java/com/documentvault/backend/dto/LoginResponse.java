package com.documentvault.backend.dto;

import lombok.Data;

@Data
public class LoginResponse {

    private boolean success;
    private String message;
    private String token;
    private UserResponse user;

    public LoginResponse(boolean success, String message,
                         String token, UserResponse user) {
        this.success = success;
        this.message = message;
        this.token = token;
        this.user = user;
    }
}