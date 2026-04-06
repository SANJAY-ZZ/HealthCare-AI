package com.cardiocare.backend.auth;

import com.cardiocare.backend.config.JwtService;
import com.cardiocare.backend.user.User;
import com.cardiocare.backend.user.UserRepository;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
@Validated
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwt) { this.users = users; this.encoder = encoder; this.jwt = jwt; }

    @PostMapping("/register")
    ResponseEntity<?> register(@RequestBody RegisterReq req) {
        if (users.findByEmail(req.email).isPresent()) return ResponseEntity.badRequest().body(Map.of("message", "Email already exists"));
        User u = new User(); u.setFullName(req.fullName); u.setEmail(req.email); u.setPasswordHash(encoder.encode(req.password));
        users.save(u); String token = jwt.generate(u.getEmail());
        return ResponseEntity.ok(Map.of("token", token, "user", Map.of("id", u.getId(), "fullName", u.getFullName(), "email", u.getEmail())));
    }
    @PostMapping("/login")
    ResponseEntity<?> login(@RequestBody LoginReq req) {
        User u = users.findByEmail(req.email).orElseThrow();
        if (!encoder.matches(req.password, u.getPasswordHash())) return ResponseEntity.badRequest().body(Map.of("message", "Invalid credentials"));
        String token = jwt.generate(u.getEmail());
        return ResponseEntity.ok(Map.of("token", token, "user", Map.of("id", u.getId(), "fullName", u.getFullName(), "email", u.getEmail())));
    }
    @Data static class RegisterReq { @NotBlank String fullName; @Email String email; @NotBlank String password; }
    @Data static class LoginReq { @Email String email; @NotBlank String password; }
}
