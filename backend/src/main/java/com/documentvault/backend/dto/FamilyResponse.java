package com.documentvault.backend.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.documentvault.backend.entity.FamilyRole;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class FamilyResponse {

    private String id;
    private String familyName;
    private List<FamilyMemberResponse> members;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}