package com.documentvault.backend.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.documentvault.backend.entity.ShareLink;
import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.repository.ShareLinkRepository;
import com.documentvault.backend.repository.VaultDocumentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ShareLinkService {

    private final ShareLinkRepository shareLinkRepository;
    private final VaultDocumentRepository vaultDocumentRepository;

    public ShareLink createShareLink(
            String documentId,
            String userId,
            LocalDateTime expiresAt) {

        VaultDocument document = vaultDocumentRepository.findById(documentId)
                .orElseThrow(() ->
                        new RuntimeException("Document not found"));

        if (!document.getOwnerId().equals(userId)) {
            throw new RuntimeException(
                    "Only the document owner can create a share link");
        }

        if (expiresAt == null ||
                !expiresAt.isAfter(LocalDateTime.now())) {
            throw new RuntimeException(
                    "Share link expiry must be in the future");
        }

        String shareToken;

        do {
            shareToken = "shr_" + UUID.randomUUID()
                    .toString()
                    .replace("-", "");
        } while (shareLinkRepository
                .findByShareToken(shareToken)
                .isPresent());

        ShareLink shareLink = new ShareLink();

        shareLink.setDocumentId(documentId);
        shareLink.setSharedBy(userId);
        shareLink.setShareToken(shareToken);
        shareLink.setExpiresAt(expiresAt);
        shareLink.setActive(true);
        shareLink.setCreatedAt(LocalDateTime.now());

        return shareLinkRepository.save(shareLink);
    }

    public VaultDocument accessShareLink(String shareToken) {

        ShareLink shareLink = shareLinkRepository
                .findByShareToken(shareToken)
                .orElseThrow(() ->
                        new RuntimeException("Share link not found"));

        if (!shareLink.isActive()) {
            throw new RuntimeException("Share link has been revoked");
        }

        if (shareLink.getExpiresAt() == null ||
                !shareLink.getExpiresAt().isAfter(LocalDateTime.now())) {
            throw new RuntimeException("Share link has expired");
        }

        return vaultDocumentRepository
                .findById(shareLink.getDocumentId())
                .orElseThrow(() ->
                        new RuntimeException("Document not found"));
    }

    public ShareLink revokeShareLink(
            String shareToken,
            String userId) {

        ShareLink shareLink = shareLinkRepository
                .findByShareToken(shareToken)
                .orElseThrow(() ->
                        new RuntimeException("Share link not found"));

        if (!shareLink.getSharedBy().equals(userId)) {
            throw new RuntimeException(
                    "Only the person who created the share link can revoke it");
        }

        if (!shareLink.isActive()) {
            throw new RuntimeException(
                    "Share link is already revoked");
        }

        shareLink.setActive(false);

        return shareLinkRepository.save(shareLink);
    }
}