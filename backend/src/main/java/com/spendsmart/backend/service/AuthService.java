package com.spendsmart.backend.service;

import com.spendsmart.backend.config.JwtUtil;
import com.spendsmart.backend.dto.AuthResponse;
import com.spendsmart.backend.dto.LoginRequest;
import com.spendsmart.backend.dto.RegisterRequest;
import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.exception.ApiException;
import com.spendsmart.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        String email = normalise(request.getEmail());

        if (userRepository.findByEmail(email).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);
        String token = jwtUtil.generateToken(savedUser.getEmail());

        return new AuthResponse(token, savedUser.getId(),
                savedUser.getName(), savedUser.getEmail());
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(normalise(request.getEmail()))
                .orElseThrow(this::invalidCredentials);

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw invalidCredentials();
        }

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token, user.getId(),
                user.getName(), user.getEmail());
    }

    /** Same message for "unknown email" and "wrong password" so attackers can't probe for accounts. */
    private ApiException invalidCredentials() {
        return new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
    }

    private String normalise(String email) {
        return email.trim().toLowerCase();
    }
}
