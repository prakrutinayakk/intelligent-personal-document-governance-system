package com.documentvault.backend.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "ShareLinks")
public class ShareLink {

    @Id
    private String id;

    private String documentId;
    private String sharedBy;
    private String shareToken;
    private LocalDateTime expiresAt;
    private boolean isActive;
    private LocalDateTime createdAt;
}