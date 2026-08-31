package com.documentvault.backend.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.VaultDocument;
import com.documentvault.backend.enums.DocumentCategory;
import com.documentvault.backend.enums.LockerType;

@Repository
public interface VaultDocumentRepository extends MongoRepository<VaultDocument, String> {

    List<VaultDocument> findByOwnerId(String ownerId);

    List<VaultDocument> findByOwnerIdAndLockerType(
            String ownerId,
            LockerType lockerType
    );

    List<VaultDocument> findByOwnerIdAndCategory(
            String ownerId,
            DocumentCategory category
    );

    List<VaultDocument> findByOwnerIdAndLockerTypeAndCategory(
            String ownerId,
            LockerType lockerType,
            DocumentCategory category
    );

    List<VaultDocument> findByFamilyId(String familyId);

    List<VaultDocument> findByFamilyIdAndLockerType(
            String familyId,
            LockerType lockerType
    );

    List<VaultDocument> findByFamilyIdAndCategory(
            String familyId,
            DocumentCategory category
    );

    List<VaultDocument> findByOwnerIdAndExpiryDateBetween(
            String ownerId,
            LocalDate start,
            LocalDate end
    );

    List<VaultDocument> findByOwnerIdAndExpiryDateBefore(
            String ownerId,
            LocalDate cutoff
    );

    List<VaultDocument> findByFamilyIdAndExpiryDateBefore(
            String familyId,
            LocalDate cutoff
    );

    List<VaultDocument> findByOwnerIdAndTitleContainingIgnoreCase(
            String ownerId,
            String title
    );

    List<VaultDocument> findByOwnerIdAndLockerTypeAndTitleContainingIgnoreCase(
            String ownerId,
            LockerType lockerType,
            String title
    );

    List<VaultDocument> findByOwnerIdAndCategoryAndExpiryDateBetween(
            String ownerId,
            DocumentCategory category,
            LocalDate start,
            LocalDate end
    );

    List<VaultDocument> findByExpiryDateBefore(LocalDate cutoff);
}