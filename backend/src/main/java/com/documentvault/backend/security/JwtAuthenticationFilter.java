package com.documentvault.backend.security;

import java.io.IOException;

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
protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain)
        throws ServletException, IOException {

    String authorizationHeader = request.getHeader("Authorization");

    if (authorizationHeader == null ||
            !authorizationHeader.startsWith("Bearer ")) {

        filterChain.doFilter(request, response);
        return;
    }

    String token = authorizationHeader.substring(7);

    try {
        if (jwtService.isTokenValid(token)
                && SecurityContextHolder.getContext().getAuthentication() == null) {

            String userId = jwtService.extractUserId(token);

            if (userId != null) {

                userRepository.findById(userId).ifPresent(user -> {

                    Long tokenVersionFromToken = jwtService.extractTokenVersion(token);

                    if (tokenVersionFromToken != null
                            && tokenVersionFromToken == user.getTokenVersion()) {

                        UsernamePasswordAuthenticationToken authentication =
                                new UsernamePasswordAuthenticationToken(
                                        userId,
                                        null,
                                        null
                                );

                        SecurityContextHolder.getContext()
                                .setAuthentication(authentication);
                    }
                });
            }
        }
    } catch (Exception e) {
        SecurityContextHolder.clearContext();
    }

    filterChain.doFilter(request, response);
}
}