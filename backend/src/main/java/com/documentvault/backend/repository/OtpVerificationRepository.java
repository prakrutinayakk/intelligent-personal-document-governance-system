package com.documentvault.backend.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.OtpVerification;
import com.documentvault.backend.enums.OtpPurpose;

@Repository
public interface OtpVerificationRepository extends MongoRepository<OtpVerification, String> {

    List<OtpVerification> findByUserId(String userId);

    Optional<OtpVerification> findByUserIdAndPurpose(String userId, OtpPurpose purpose);

    Optional<OtpVerification> findByEmailAndPurpose(String email, OtpPurpose purpose);

    List<OtpVerification> findByExpiresAtBefore(LocalDateTime cutoff);

    List<OtpVerification> findByExpiresAtBeforeAndUsedFalse(LocalDateTime cutoff);

    List<OtpVerification> findByUserIdAndUsedFalse(String userId);

    Optional<OtpVerification> findByUserIdAndPurposeAndUsedFalse(String userId, OtpPurpose purpose);

    void deleteByExpiresAtBefore(LocalDateTime cutoff);
}
