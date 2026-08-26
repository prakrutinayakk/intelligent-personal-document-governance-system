package com.documentvault.backend.service;

import java.time.LocalDateTime;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.documentvault.backend.dto.AuthResponse;
import com.documentvault.backend.dto.AuthUserResponse;
import com.documentvault.backend.dto.LoginRequest;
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

    public AuthResponse signup(SignupRequest request) {

        System.out.println("Signup request received: " + request.getEmail());

        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(
                    false,
                    "Email already exists",
                    null,
                    null
            );
        }

        if (userRepository.existsByPhone(request.getMobileNumber())) {
            return new AuthResponse(
                    false,
                    "Phone number already exists",
                    null,
                    null
            );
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

        System.out.println("User saved successfully!");

        AuthUserResponse userResponse = new AuthUserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone()
        );

        return new AuthResponse(
                true,
                "User registered successfully",
                null,
                userResponse
        );
    }

    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPasswordHash())) {

            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);

        AuthUserResponse userResponse = new AuthUserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone()
        );

        return new AuthResponse(
                true,
                "Login successful",
                token,
                userResponse
        );
    }
    public void logout(String userId) {

    User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

    user.setTokenVersion(user.getTokenVersion() + 1);
    user.setUpdatedAt(LocalDateTime.now());

    userRepository.save(user);
}
}