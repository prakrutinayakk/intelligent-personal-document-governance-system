package com.documentvault.backend.service;

import java.time.LocalDateTime;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.documentvault.backend.dto.ChangePasswordRequest;
import com.documentvault.backend.dto.LoginRequest;
import com.documentvault.backend.dto.LoginResponse;
import com.documentvault.backend.dto.UserResponse;
import com.documentvault.backend.dto.ResetPasswordRequest;
import com.documentvault.backend.dto.SignupRequest;
import com.documentvault.backend.entity.User;
import com.documentvault.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final OtpService otpService;

    // REGISTER
    public String signup(SignupRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        if (userRepository.existsByPhone(request.getMobileNumber())) {
            return "Phone number already exists";
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phone(request.getMobileNumber())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .emailVerified(false)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        userRepository.save(user);

        String otp = otpService.generateAndSaveOtp(
                request.getEmail(),
                "EMAIL_VERIFICATION"
        );

        return "User registered successfully. Email verification OTP: " + otp;
    }

    // LOGIN
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPasswordHash())) {

            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);
return new LoginResponse(
        true,
        "Login successful",
        token,
        new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail()
        )
);
        
    }

    // LOGOUT
    public void logout(String userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setTokenVersion(user.getTokenVersion() + 1);
        user.setUpdatedAt(LocalDateTime.now());

        userRepository.save(user);
    }

    // RESET PASSWORD
    public String resetPassword(ResetPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            return "No account found with this email address";
        }

        user.setPasswordHash(
                passwordEncoder.encode(request.getNewPassword())
        );

        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);

        return "Password reset successfully";
    }

    // CHANGE PASSWORD
    public String changePassword(ChangePasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            return "No account found with this email address";
        }

        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPasswordHash())) {

            return "Current password is incorrect";
        }

        if (passwordEncoder.matches(
                request.getNewPassword(),
                user.getPasswordHash())) {

            return "New password must be different from current password";
        }

        user.setPasswordHash(
                passwordEncoder.encode(request.getNewPassword())
        );

        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);

        return "Password changed successfully";
    }

    // EMAIL VERIFICATION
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
        user.setUpdatedAt(LocalDateTime.now());

        userRepository.save(user);

        return "Email verified successfully";
    }

    // FIND USER BY PHONE
    public User findByPhone(String phone) {

        return userRepository.findByPhone(phone)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}