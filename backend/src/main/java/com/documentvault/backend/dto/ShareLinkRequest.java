package com.documentvault.backend.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class ShareLinkRequest {

    private String documentId;

    private LocalDateTime expiresAt;

}