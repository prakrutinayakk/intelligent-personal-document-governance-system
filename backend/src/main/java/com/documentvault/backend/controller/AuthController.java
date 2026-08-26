package com.documentvault.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import com.documentvault.backend.dto.AuthResponse;
import com.documentvault.backend.dto.LoginRequest;
import com.documentvault.backend.dto.SignupRequest;
import com.documentvault.backend.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(
            @Valid @RequestBody SignupRequest request) {

        AuthResponse response = authService.signup(request);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }
    @GetMapping("/validate-token")
public ResponseEntity<AuthResponse> validateToken(
        Authentication authentication) {

    return ResponseEntity.ok(
            new AuthResponse(
                    true,
                    "Token is valid",
                    null,
                    null
            )
    );
}
@PostMapping("/logout")
public ResponseEntity<AuthResponse> logout(Authentication authentication) {
    authService.logout(authentication.getName());

    return ResponseEntity.ok(
            new AuthResponse(
                    true,
                    "Logout successful",
                    null,
                    null
            )
    );
}
}