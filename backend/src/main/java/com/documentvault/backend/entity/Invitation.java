package com.documentvault.backend.entity;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "invitations")
public class Invitation {

    @Id
    private String id;

    private String familyId;

    private String invitedBy;

    private String inviteeEmail;

    private String status;

    private String token;

    private LocalDateTime expiresAt;

    private LocalDateTime createdAt;
}