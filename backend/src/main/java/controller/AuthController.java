package com.documentvault.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.documentvault.backend.dto.ChangePasswordRequest;
import com.documentvault.backend.dto.EmailVerificationRequest;
import com.documentvault.backend.dto.ForgotPasswordRequest;
import com.documentvault.backend.dto.LoginRequest;
import com.documentvault.backend.dto.LoginResponse;
import com.documentvault.backend.dto.OtpRequest;
import com.documentvault.backend.dto.ResendOtpRequest;
import com.documentvault.backend.dto.ResetPasswordRequest;
import com.documentvault.backend.dto.SignupRequest;
import com.documentvault.backend.entity.User;
import com.documentvault.backend.service.AuthService;
import com.documentvault.backend.service.OtpService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private OtpService otpService;

    // ---------------- REGISTER ----------------

    @PostMapping("/register")
    public String signup(@Valid @RequestBody SignupRequest request) {
        return authService.signup(request);
    }

    // ---------------- LOGIN ----------------

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    // ---------------- FIND USER BY PHONE ----------------
    // Temporary endpoint for testing

    @GetMapping("/find-by-phone")
    public User findByPhone(@RequestParam String phone) {
        return authService.findByPhone(phone);
    }

    // ---------------- FORGOT PASSWORD ----------------

    @PostMapping("/forgot-password")
    public String forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request) {

        String email = request.getEmail();

        String otp = otpService.generateAndSaveOtp(
                email,
                "PASSWORD_RESET"
        );

        return "OTP generated successfully. OTP: " + otp;
    }

    // ---------------- VERIFY OTP ----------------

    @PostMapping("/verify-otp")
    public String verifyOtp(
            @Valid @RequestBody OtpRequest request) {

        boolean valid = otpService.verifyOtp(
                request.getEmail(),
                "PASSWORD_RESET",
                request.getOtp()
        );

        if (!valid) {
            return "Invalid or expired OTP";
        }

        return "OTP verified successfully";
    }

    // ---------------- RESEND OTP ----------------

    @PostMapping("/resend-otp")
    public String resendOtp(
            @Valid @RequestBody ResendOtpRequest request) {

        String otp = otpService.generateAndSaveOtp(
                request.getEmail(),
                "PASSWORD_RESET"
        );

        return "OTP resent successfully. OTP: " + otp;
    }

    // ---------------- RESEND EMAIL VERIFICATION OTP ----------------

    @PostMapping("/resend-verification-otp")
    public String resendVerificationOtp(
            @Valid @RequestBody ForgotPasswordRequest request) {

        String otp = otpService.generateAndSaveOtp(
                request.getEmail(),
                "EMAIL_VERIFICATION"
        );

        return "Email verification OTP resent successfully. OTP: " + otp;
    }

    // ---------------- RESET PASSWORD ----------------

    @PostMapping("/reset-password")
    public String resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        boolean verified = otpService.isOtpVerified(
                request.getEmail(),
                "PASSWORD_RESET",
                request.getOtp()
        );

        if (!verified) {
            return "Please verify OTP before resetting password";
        }

        return authService.resetPassword(request);
    }

    // ---------------- CHANGE PASSWORD ----------------

    @PostMapping("/change-password")
    public String changePassword(
            @Valid @RequestBody ChangePasswordRequest request) {

        return authService.changePassword(request);
    }

    // ---------------- EMAIL VERIFICATION ----------------

    @PostMapping("/verify-email")
    public String verifyEmail(
            @Valid @RequestBody EmailVerificationRequest request) {

        boolean valid = otpService.verifyOtp(
                request.getEmail(),
                "EMAIL_VERIFICATION",
                request.getOtp()
        );

        if (!valid) {
            return "Invalid or expired OTP";
        }

        return authService.verifyEmail(request.getEmail());
    }
}