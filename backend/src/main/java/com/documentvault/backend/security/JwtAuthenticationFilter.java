package com.documentvault.backend.security;

import java.io.IOException;
import java.util.Collections;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.documentvault.backend.repository.UserRepository;
import com.documentvault.backend.service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;
@Override
protected boolean shouldNotFilter(HttpServletRequest request) {
    return request.getServletPath().startsWith("/api/auth/");
}

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authorizationHeader = request.getHeader("Authorization");

        System.out.println("AUTH HEADER = " + authorizationHeader);

        if (authorizationHeader == null ||
                !authorizationHeader.startsWith("Bearer ")) {

            System.out.println("JWT FILTER: No Bearer token");

            filterChain.doFilter(request, response);
            return;
        }

        String token = authorizationHeader.substring(7);

        try {
            System.out.println("JWT FILTER: token received");

            boolean valid = jwtService.isTokenValid(token);

            System.out.println("JWT FILTER: token valid = " + valid);

            if (valid &&
                    SecurityContextHolder.getContext().getAuthentication() == null) {

                String userId = jwtService.extractUserId(token);

                System.out.println("JWT FILTER: userId = " + userId);

                if (userId != null) {

                    userRepository.findById(userId).ifPresentOrElse(user -> {

                        System.out.println(
                                "JWT FILTER: user found = " + user.getEmail()
                        );

                        Long tokenVersionFromToken =
                                jwtService.extractTokenVersion(token);

                        System.out.println(
                                "JWT FILTER: tokenVersion = "
                                        + tokenVersionFromToken
                                        + ", userVersion = "
                                        + user.getTokenVersion()
                        );

                        if (tokenVersionFromToken != null &&
                                tokenVersionFromToken == user.getTokenVersion()) {

                            System.out.println(
                                    "JWT FILTER: AUTHENTICATING USER"
                            );

                            UsernamePasswordAuthenticationToken authentication =
                                    new UsernamePasswordAuthenticationToken(
                                            userId,
                                            null,
                                            Collections.emptyList()
                                    );

                            SecurityContextHolder.getContext()
                                    .setAuthentication(authentication);

                            System.out.println(
                                    "AUTH AFTER SET = "
                                            + SecurityContextHolder
                                                    .getContext()
                                                    .getAuthentication()
                            );

                        } else {

                            System.out.println(
                                    "JWT FILTER: TOKEN VERSION FAILED"
                            );
                        }

                    }, () -> {

                        System.out.println(
                                "JWT FILTER: USER NOT FOUND"
                        );
                    });
                }
            }

        } catch (Exception e) {

            System.out.println("JWT FILTER ERROR:");
            e.printStackTrace();

            SecurityContextHolder.clearContext();
        }

        System.out.println(
                "AUTH BEFORE CHAIN = "
                        + SecurityContextHolder
                                .getContext()
                                .getAuthentication()
        );

        filterChain.doFilter(request, response);
    }
}