package com.documentvault.backend.service;

import java.security.SecureRandom;
import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.documentvault.backend.entity.Otp;
import com.documentvault.backend.repository.OtpRepository;

@Service
public class OtpService {

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private EmailService emailService;

    private final SecureRandom random = new SecureRandom();

    // ---------------- GENERATE OTP ----------------

    public String generateAndSaveOtp(String email, String purpose) {

        // Delete previous OTP
        otpRepository.deleteByEmailAndPurpose(email, purpose);

        // Generate 6-digit OTP
        String otpCode = String.format(
                "%06d",
                random.nextInt(1000000)
        );

        Otp otp = Otp.builder()
                .email(email)
                .otp(otpCode)
                .purpose(purpose)
                .expiresAt(LocalDateTime.now().plusMinutes(5))
                .build();

        otpRepository.save(otp);

        // Send OTP email
        emailService.sendOtpEmail(
                email,
                otpCode,
                purpose
        );

        return otpCode;
    }

    // ---------------- VERIFY OTP ----------------

    public boolean verifyOtp(
            String email,
            String purpose,
            String otpCode) {

        Otp otp = otpRepository
                .findTopByEmailAndPurposeOrderByCreatedAtDesc(
                        email,
                        purpose
                )
                .orElse(null);

        if (otp == null) {
            return false;
        }

        if (otp.isVerified()) {
            return false;
        }

        if (otp.getExpiresAt().isBefore(LocalDateTime.now())) {
            return false;
        }

        if (!otp.getOtp().equals(otpCode)) {
            return false;
        }

        otp.setVerified(true);
        otpRepository.save(otp);

        return true;
    }

    // ---------------- CHECK VERIFIED OTP ----------------

    public boolean isOtpVerified(
            String email,
            String purpose,
            String otpCode) {

        Otp otp = otpRepository
                .findTopByEmailAndPurposeOrderByCreatedAtDesc(
                        email,
                        purpose
                )
                .orElse(null);

        if (otp == null) {
            return false;
        }

        if (!otp.isVerified()) {
            return false;
        }

        if (otp.getExpiresAt().isBefore(LocalDateTime.now())) {
            return false;
        }

        return otp.getOtp().equals(otpCode);
    }
}