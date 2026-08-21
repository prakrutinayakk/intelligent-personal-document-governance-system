package com.documentvault.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.documentvault.backend.dto.SignupRequest;
import com.documentvault.backend.entity.User;
import com.documentvault.backend.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    public String signup(SignupRequest request) {

    // Check if email already exists
    if (userRepository.existsByEmail(request.getEmail())) {
        return "Email already registered";
    }

    // Check if phone already exists
    if (userRepository.existsByPhone(request.getPhone())) {
        return "Phone number already registered";
    }

    // Create new user
    User user = User.builder()
            .fullName(request.getFullName())
            .email(request.getEmail())
            .phone(request.getPhone())
            .passwordHash(passwordEncoder.encode(request.getPassword()))
            .build();

    // Save user
    userRepository.save(user);

    return "User registered successfully";
}

}