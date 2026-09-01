package com.documentvault.backend.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.ShareLink;

@Repository
public interface ShareLinkRepository extends MongoRepository<ShareLink, String> {

    Optional<ShareLink> findByShareToken(String shareToken);

    Optional<ShareLink> findByShareTokenAndIsActiveTrue(String shareToken);

    void deleteByDocumentId(String documentId);
}