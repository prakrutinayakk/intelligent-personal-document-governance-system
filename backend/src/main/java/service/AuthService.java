package com.documentvault.backend.service;

import com.documentvault.backend.dto.ChangePasswordRequest;
import com.documentvault.backend.dto.LoginRequest;
import com.documentvault.backend.dto.LoginResponse;
import com.documentvault.backend.dto.ResetPasswordRequest;
import com.documentvault.backend.dto.SignupRequest;
import com.documentvault.backend.entity.User;
import com.documentvault.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private OtpService otpService;


    // =========================================================
    // REGISTER
    // =========================================================

    public String signup(SignupRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already registered";
        }

        if (userRepository.existsByPhone(request.getMobileNumber())) {
            return "Phone number already registered";
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phone(request.getMobileNumber())
                .passwordHash(
                        passwordEncoder.encode(request.getPassword())
                )
                .emailVerified(false)
                .build();

        userRepository.save(user);

        // Generate email verification OTP
        String otp = otpService.generateAndSaveOtp(
                request.getEmail(),
                "EMAIL_VERIFICATION"
        );

        // Development/testing response
        return "User registered successfully. Email verification OTP: " + otp;
    }


    // =========================================================
    // LOGIN
    // =========================================================

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid email address or password"
                        ));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPasswordHash())) {

            throw new RuntimeException(
                    "Invalid email address or password"
            );
        }

        return new LoginResponse(
                true,
                "Login successful",
                jwtService.generateToken(user.getEmail()),
                user
        );
    }


    // =========================================================
    // RESET PASSWORD
    // =========================================================

    public String resetPassword(ResetPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            return "No account found with this email address";
        }

        user.setPasswordHash(
                passwordEncoder.encode(request.getNewPassword())
        );

        user.setUpdatedAt(
                java.time.LocalDateTime.now()
        );

        userRepository.save(user);

        return "Password reset successfully";
    }


    // =========================================================
    // CHANGE PASSWORD
    // =========================================================

    public String changePassword(ChangePasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            return "No account found with this email address";
        }

        // Check current password
        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPasswordHash())) {

            return "Current password is incorrect";
        }

        // Prevent using the same password
        if (passwordEncoder.matches(
                request.getNewPassword(),
                user.getPasswordHash())) {

            return "New password must be different from current password";
        }

        // Update password
        user.setPasswordHash(
                passwordEncoder.encode(request.getNewPassword())
        );

        user.setUpdatedAt(
                java.time.LocalDateTime.now()
        );

        userRepository.save(user);

        return "Password changed successfully";
    }


    // =========================================================
    // EMAIL VERIFICATION
    // =========================================================

    public String verifyEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElse(null);

        if (user == null) {
            return "No account found with this email address";
        }

        if (user.isEmailVerified()) {
            return "Email is already verified";
        }

        user.setEmailVerified(true);

        user.setUpdatedAt(
                java.time.LocalDateTime.now()
        );

        userRepository.save(user);

        return "Email verified successfully";
    }


    // =========================================================
    // FIND USER BY PHONE
    // TEMPORARY TESTING METHOD
    // =========================================================

    public User findByPhone(String phone) {

        return userRepository.findByPhone(phone)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}