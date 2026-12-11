
package com.smartlearn.smartlearn_backend.service;

import com.smartlearn.smartlearn_backend.dto.RegisterRequest;
import com.smartlearn.smartlearn_backend.dto.LoginRequest;
import com.smartlearn.smartlearn_backend.entity.User;
import com.smartlearn.smartlearn_backend.entity.UserRole;
import com.smartlearn.smartlearn_backend.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerUser(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                "Email is already registered"
            );
        }

        UserRole role;

        try {
            role = UserRole.valueOf(
                request.getRole().trim().toUpperCase()
            );
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException(
                "Invalid user role"
            );
        }

        if (role == UserRole.ADMIN) {
            throw new IllegalArgumentException(
                "Admin accounts cannot be created through public registration"
            );
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(email);
        user.setPassword(
            passwordEncoder.encode(request.getPassword())
        );
        user.setRole(role);

        return userRepository.save(user);
    }

    public User loginUser(LoginRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "Invalid email or password"
                )
            );

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {
            throw new IllegalArgumentException(
                "Invalid email or password"
            );
        }

        if (!user.isActive()) {
            throw new IllegalArgumentException(
                "Your account is inactive"
            );
        }

        return user;
    }
}
