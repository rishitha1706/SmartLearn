
package com.smartlearn.smartlearn_backend.dto;

public class LoginResponse {

    private String message;
    private String token;
    private String fullName;
    private String email;
    private String role;

    public LoginResponse(
            String message,
            String token,
            String fullName,
            String email,
            String role) {
        this.message = message;
        this.token = token;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
    }

    public String getMessage() {
        return message;
    }

    public String getToken() {
        return token;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }
}
