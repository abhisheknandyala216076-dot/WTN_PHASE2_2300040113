package com.stayease.auth.service;

import com.stayease.auth.dto.AuthResponse;
import com.stayease.auth.dto.LoginRequest;
import com.stayease.auth.dto.RegisterRequest;
import com.stayease.auth.entity.Role;
import com.stayease.auth.entity.User;
import com.stayease.auth.exception.ConflictException;
import com.stayease.auth.repository.UserRepository;
import com.stayease.auth.security.JwtService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtService jwtService;
    @InjectMocks private AuthService authService;

    @Test
    void register_success_returnsTokenAndPreventsAdminEscalation() {
        RegisterRequest req = new RegisterRequest();
        req.setFullName("Test Guest");
        req.setEmail("Guest@Example.com");
        req.setPassword("secret123");
        req.setRole(Role.ADMIN); // Attempted escalation

        when(userRepository.existsByEmailIgnoreCase("guest@example.com")).thenReturn(false);
        when(passwordEncoder.encode("secret123")).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(10L);
            return u;
        });
        when(jwtService.generateToken(any(User.class))).thenReturn("jwt-token-123");
        when(jwtService.getExpirationMs()).thenReturn(86400000L);

        AuthResponse response = authService.register(req);

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.CUSTOMER);
        assertThat(captor.getValue().getEmail()).isEqualTo("guest@example.com");
        assertThat(response.getToken()).isEqualTo("jwt-token-123");
        assertThat(response.getUser().getId()).isEqualTo(10L);
    }

    @Test
    void register_duplicateEmail_throwsConflictException() {
        RegisterRequest req = new RegisterRequest();
        req.setFullName("Dup");
        req.setEmail("taken@stayease.com");
        req.setPassword("secret123");

        when(userRepository.existsByEmailIgnoreCase("taken@stayease.com")).thenReturn(true);

        assertThatThrownBy(() -> authService.register(req))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("already exists");
        verify(userRepository, never()).save(any());
    }

    @Test
    void login_validCredentials_returnsAuthResponse() {
        LoginRequest req = new LoginRequest();
        req.setEmail("customer@stayease.com");
        req.setPassword("Customer@123");

        User user = User.builder()
                .id(4L).fullName("Rohan").email("customer@stayease.com")
                .password("encoded").role(Role.CUSTOMER).enabled(true).build();

        when(userRepository.findByEmailIgnoreCase("customer@stayease.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("Customer@123", "encoded")).thenReturn(true);
        when(jwtService.generateToken(user)).thenReturn("mock-jwt");
        when(jwtService.getExpirationMs()).thenReturn(86400000L);

        AuthResponse res = authService.login(req);

        assertThat(res.getToken()).isEqualTo("mock-jwt");
        assertThat(res.getUser().getRole()).isEqualTo(Role.CUSTOMER);
    }

    @Test
    void login_wrongPassword_throwsBadCredentials() {
        LoginRequest req = new LoginRequest();
        req.setEmail("customer@stayease.com");
        req.setPassword("wrong");

        User user = User.builder().id(4L).email("customer@stayease.com").password("encoded").enabled(true).build();
        when(userRepository.findByEmailIgnoreCase("customer@stayease.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong", "encoded")).thenReturn(false);

        assertThatThrownBy(() -> authService.login(req))
                .isInstanceOf(BadCredentialsException.class);
    }
}
