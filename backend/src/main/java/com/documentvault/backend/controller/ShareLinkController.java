package com.documentvault.backend.controller;

import java.time.LocalDateTime;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.documentvault.backend.dto.ShareLinkRequest;
import com.documentvault.backend.entity.ShareLink;
import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.service.ShareLinkService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/share")
@RequiredArgsConstructor
public class ShareLinkController {

    private final ShareLinkService shareLinkService;

    @PostMapping
    public ResponseEntity<ShareLink> createShareLink(
            @RequestBody ShareLinkRequest request,
            Authentication authentication) {

        String userId = authentication.getName();

        ShareLink shareLink = shareLinkService.createShareLink(
                request.getDocumentId(),
                userId,
                request.getExpiresAt()
        );

        return ResponseEntity.ok(shareLink);
    }

    @GetMapping("/{shareToken}")
    public ResponseEntity<VaultDocument> accessShareLink(
            @PathVariable String shareToken) {

        VaultDocument document =
                shareLinkService.accessShareLink(shareToken);

        return ResponseEntity.ok(document);
    }

    @PostMapping("/{shareToken}/revoke")
    public ResponseEntity<ShareLink> revokeShareLink(
            @PathVariable String shareToken,
            Authentication authentication) {

        String userId = authentication.getName();

        ShareLink shareLink =
                shareLinkService.revokeShareLink(
                        shareToken,
                        userId
                );

        return ResponseEntity.ok(shareLink);
    }
}