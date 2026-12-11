
package com.smartlearn.smartlearn_backend.controller;

import com.smartlearn.smartlearn_backend.dto.RegisterRequest;
import com.smartlearn.smartlearn_backend.dto.LoginRequest;
import com.smartlearn.smartlearn_backend.dto.LoginResponse;
import com.smartlearn.smartlearn_backend.entity.User;
import com.smartlearn.smartlearn_backend.security.JwtService;
import com.smartlearn.smartlearn_backend.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserService userService;
    private final JwtService jwtService;

    public AuthController(
            UserService userService,
            JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(
            @Valid @RequestBody RegisterRequest request) {
        try {
            User user = userService.registerUser(request);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                    "message", "Account created successfully!",
                    "id", user.getId(),
                    "fullName", user.getFullName(),
                    "email", user.getEmail(),
                    "role", user.getRole().name()
                )
            );

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(
                Map.of("message", ex.getMessage())
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
            @Valid @RequestBody LoginRequest request) {
        try {
            User user = userService.loginUser(request);

            String token = jwtService.generateToken(user.getEmail());

            LoginResponse response = new LoginResponse(
                "Login successful!",
                token,
                user.getFullName(),
                user.getEmail(),
                user.getRole().name()
            );

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of("message", ex.getMessage())
            );
        }
    }
}
