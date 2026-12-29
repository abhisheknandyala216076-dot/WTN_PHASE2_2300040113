package com.stayease.auth.config;

import com.stayease.auth.entity.Role;
import com.stayease.auth.entity.User;
import com.stayease.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }
        List<User> seedUsers = List.of(
                User.builder()
                        .fullName("Ananya Sharma")
                        .email("admin@stayease.com")
                        .password(passwordEncoder.encode("Admin@123"))
                        .phone("+91 98200 11001")
                        .role(Role.ADMIN)
                        .enabled(true)
                        .build(),
                User.builder()
                        .fullName("Vikram Mehta")
                        .email("manager@stayease.com")
                        .password(passwordEncoder.encode("Manager@123"))
                        .phone("+91 98200 22002")
                        .role(Role.HOTEL_MANAGER)
                        .enabled(true)
                        .build(),
                User.builder()
                        .fullName("Priya Nair")
                        .email("priya.manager@stayease.com")
                        .password(passwordEncoder.encode("Manager@123"))
                        .phone("+91 98200 22003")
                        .role(Role.HOTEL_MANAGER)
                        .enabled(true)
                        .build(),
                User.builder()
                        .fullName("Rohan Kulkarni")
                        .email("customer@stayease.com")
                        .password(passwordEncoder.encode("Customer@123"))
                        .phone("+91 98200 33004")
                        .role(Role.CUSTOMER)
                        .enabled(true)
                        .build(),
                User.builder()
                        .fullName("Meera Iyer")
                        .email("meera@stayease.com")
                        .password(passwordEncoder.encode("Customer@123"))
                        .phone("+91 98200 33005")
                        .role(Role.CUSTOMER)
                        .enabled(true)
                        .build()
        );
        userRepository.saveAll(seedUsers);
        log.info("Seeded {} demo user accounts in auth_db", seedUsers.size());
    }
}
