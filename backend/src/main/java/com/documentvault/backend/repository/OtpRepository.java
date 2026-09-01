package com.documentvault.backend.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.Otp;

@Repository
public interface OtpRepository extends MongoRepository<Otp, String> {

    Optional<Otp> findTopByEmailAndPurposeOrderByCreatedAtDesc(
            String email,
            String purpose
    );

    void deleteByEmailAndPurpose(String email, String purpose);
}