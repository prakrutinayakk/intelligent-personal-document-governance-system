package com.documentvault.backend.dto;

import java.time.LocalDateTime;

import com.documentvault.backend.entity.FamilyRole;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class FamilyMemberResponse {

    private String userId;
    private FamilyRole role;
    private LocalDateTime joinedAt;
}