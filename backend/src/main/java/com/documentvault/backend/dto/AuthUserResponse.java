package com.documentvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthUserResponse {

    private String id;
    private String fullName;
    private String email;
    private String mobileNumber;
}