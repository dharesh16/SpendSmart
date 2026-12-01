package com.spendsmart.backend.service;

import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.exception.ApiException;
import com.spendsmart.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    /** Resolves the logged-in user from the email stored in the JWT. */
    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User no longer exists"));
    }
}
