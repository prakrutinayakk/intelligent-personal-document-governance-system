package com.documentvault.backend.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.Family;

@Repository
public interface FamilyRepository extends MongoRepository<Family, String> {

    Optional<Family> findByMembersUserId(String userId);
}