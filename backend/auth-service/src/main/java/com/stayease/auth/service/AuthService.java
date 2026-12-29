package com.stayease.auth.service;

import com.stayease.auth.dto.*;
import com.stayease.auth.entity.Role;
import com.stayease.auth.entity.User;
import com.stayease.auth.exception.BadRequestException;
import com.stayease.auth.exception.ConflictException;
import com.stayease.auth.exception.ResourceNotFoundException;
import com.stayease.auth.repository.UserRepository;
import com.stayease.auth.security.JwtService;
import io.jsonwebtoken.Claims;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ConflictException("An account with email " + normalizedEmail + " already exists");
        }

        // Prevent self-assigning ADMIN role via public registration
        Role assignedRole = request.getRole() == Role.HOTEL_MANAGER ? Role.HOTEL_MANAGER : Role.CUSTOMER;

        User user = User.builder()
                .fullName(request.getFullName().trim())
                .email(normalizedEmail)
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(assignedRole)
                .enabled(true)
                .build();

        User saved = userRepository.save(user);
        log.info("Registered new user id={} email={} role={}", saved.getId(), saved.getEmail(), saved.getRole());

        String token = jwtService.generateToken(saved);
        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .expiresInMs(jwtService.getExpirationMs())
                .user(UserDto.fromEntity(saved))
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid credentials");
        }

        if (!Boolean.TRUE.equals(user.getEnabled())) {
            throw new DisabledException("Account is disabled");
        }

        String token = jwtService.generateToken(user);
        log.info("User logged in: email={} role={}", user.getEmail(), user.getRole());
        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .expiresInMs(jwtService.getExpirationMs())
                .user(UserDto.fromEntity(user))
                .build();
    }

    public Map<String, Object> validateToken(String token) {
        if (!jwtService.isTokenValid(token)) {
            throw new BadRequestException("Invalid or expired token");
        }
        Claims claims = jwtService.extractAllClaims(token);
        return Map.of(
                "valid", true,
                "userId", claims.get("userId"),
                "email", claims.getSubject(),
                "fullName", claims.get("fullName"),
                "role", claims.get("role")
        );
    }

    public UserDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return UserDto.fromEntity(user);
    }

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserDto::fromEntity)
                .toList();
    }

    @Transactional
    public UserDto updateProfile(Long userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        user.setFullName(request.getFullName().trim());
        user.setPhone(request.getPhone());
        return UserDto.fromEntity(userRepository.save(user));
    }

    @Transactional
    public UserDto updateRole(Long userId, Role role) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        user.setRole(role);
        log.info("Updated role for user id={} to {}", userId, role);
        return UserDto.fromEntity(userRepository.save(user));
    }

    @Transactional
    public UserDto updateStatus(Long userId, boolean enabled) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        user.setEnabled(enabled);
        log.info("Updated status for user id={} to enabled={}", userId, enabled);
        return UserDto.fromEntity(userRepository.save(user));
    }
}
