package com.spendsmart.backend.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.Instant;
import java.util.Map;

/** JSON body returned for every error: { status, message, errors, timestamp }. */
@Data
@AllArgsConstructor
public class ApiError {
    private int status;
    private String message;
    /** Field-level validation messages (field name -> message). Empty for non-validation errors. */
    private Map<String, String> errors;
    private Instant timestamp;

    public static ApiError of(int status, String message) {
        return new ApiError(status, message, Map.of(), Instant.now());
    }
}
