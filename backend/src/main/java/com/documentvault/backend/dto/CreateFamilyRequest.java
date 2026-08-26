package com.documentvault.backend.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateFamilyRequest {

    @NotBlank(message = "Family name is required")
    private String familyName;
}