package com.documentvault.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import lombok.Data;

@Data
public class InviteMemberRequest {

    @NotBlank
    @Email
    private String inviteeEmail;
}