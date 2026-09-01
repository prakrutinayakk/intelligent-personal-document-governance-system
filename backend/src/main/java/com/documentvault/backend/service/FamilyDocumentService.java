package com.documentvault.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import java.util.List;
import com.documentvault.backend.entity.Family;
import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.enums.LockerType;
import com.documentvault.backend.repository.FamilyRepository;
import com.documentvault.backend.repository.VaultDocumentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FamilyDocumentService {

    private final VaultDocumentRepository vaultDocumentRepository;
    private final FamilyRepository familyRepository;

    public VaultDocument moveToFamily(
            String documentId,
            String userId,
            String familyId) {

        VaultDocument document = vaultDocumentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        if (!document.getOwnerId().equals(userId)) {
            throw new RuntimeException("Only the document owner can move it");
        }

        if (document.getLockerType() != LockerType.PERSONAL) {
            throw new RuntimeException("Document is not in personal locker");
        }

        if (!isFamilyMember(familyId, userId)) {
            throw new RuntimeException("User is not a member of this family");
        }

        document.setFamilyId(familyId);
        document.setLockerType(LockerType.FAMILY);
        document.setUpdatedAt(LocalDateTime.now());

        return vaultDocumentRepository.save(document);
    }

    public boolean isDocumentOwner(String documentId, String userId) {

        VaultDocument document = vaultDocumentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        return document.getOwnerId().equals(userId);
    }

    public boolean isFamilyMember(String familyId, String userId) {

        Family family = familyRepository.findById(familyId)
                .orElseThrow(() -> new RuntimeException("Family not found"));

        return family.getMembers().stream()
                .anyMatch(member ->
                        member.getUserId().equals(userId)
                );
    }
    public List<VaultDocument> getFamilyDocuments(
        String familyId,
        String userId) {

     validateFamilyMembership(familyId, userId);

    return vaultDocumentRepository.findByFamilyIdAndLockerType(
            familyId,
            LockerType.FAMILY
    );
}
public void validateFamilyMembership(String familyId, String userId) {

    if (!isFamilyMember(familyId, userId)) {
        throw new RuntimeException(
                "User is not authorized to access this family"
        );
    }
}
public VaultDocument editFamilyDocument(
        String documentId,
        String userId,
        String title,
        String notes) {

    VaultDocument document = vaultDocumentRepository.findById(documentId)
            .orElseThrow(() -> new RuntimeException("Document not found"));

    validateFamilyMembership(document.getFamilyId(), userId);

    if (!isDocumentOwner(documentId, userId)) {
        throw new RuntimeException(
                "Only the document owner can edit it"
        );
    }

    document.setTitle(title);
    document.setNotes(notes);
    document.setUpdatedAt(LocalDateTime.now());

    return vaultDocumentRepository.save(document);
}
public void deleteFamilyDocument(
        String documentId,
        String userId) {

    VaultDocument document = vaultDocumentRepository.findById(documentId)
            .orElseThrow(() -> new RuntimeException("Document not found"));

    validateFamilyMembership(document.getFamilyId(), userId);

    if (!isDocumentOwner(documentId, userId)) {
        throw new RuntimeException(
                "Only the document owner can delete it"
        );
    }

    vaultDocumentRepository.delete(document);
}
}