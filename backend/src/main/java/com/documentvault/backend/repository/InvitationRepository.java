package com.documentvault.backend.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.Invitation;

@Repository
public interface InvitationRepository extends MongoRepository<Invitation, String> {

    Optional<Invitation> findByToken(String token);

    boolean existsByInviteeEmailAndFamilyIdAndStatus(
            String inviteeEmail,
            String familyId,
            String status
    );
}