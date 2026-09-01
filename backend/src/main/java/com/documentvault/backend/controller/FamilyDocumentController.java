package com.documentvault.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.service.FamilyDocumentService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/family")
@RequiredArgsConstructor
public class FamilyDocumentController {

    private final FamilyDocumentService familyDocumentService;

    @GetMapping("/documents")
    public ResponseEntity<List<VaultDocument>> getFamilyDocuments(
            @RequestParam String familyId,
            Authentication authentication) {

        List<VaultDocument> documents =
                familyDocumentService.getFamilyDocuments(
                        familyId,
                        authentication.getName()
                );

        return ResponseEntity.ok(documents);
    }
}