package com.documentvault.backend.dto;

import com.documentvault.backend.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {

    private boolean success;
    private String message;
    private String token;
    private User user;
}