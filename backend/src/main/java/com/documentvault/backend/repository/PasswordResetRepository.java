package com.documentvault.backend.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.documentvault.backend.entity.PasswordReset;

@Repository
public interface PasswordResetRepository extends MongoRepository<PasswordReset, String> {

    Optional<PasswordReset> findByTokenHash(String tokenHash);

    Optional<PasswordReset> findByUserIdAndUsedFalse(String userId);

    List<PasswordReset> findByExpiresAtBefore(LocalDateTime cutoff);

    List<PasswordReset> findByExpiresAtBeforeAndUsedFalse(LocalDateTime cutoff);

    List<PasswordReset> findByUserId(String userId);

    void deleteByExpiresAtBefore(LocalDateTime cutoff);
}
