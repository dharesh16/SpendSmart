package com.spendsmart.backend.util;

import com.spendsmart.backend.exception.ApiException;
import org.springframework.http.HttpStatus;

import java.time.YearMonth;
import java.time.format.DateTimeParseException;

public final class DateUtil {

    private DateUtil() {
    }

    /** Parses "yyyy-MM". Returns null when the value is null/blank (meaning "no month filter"). */
    public static YearMonth parseMonth(String month) {
        if (month == null || month.isBlank()) {
            return null;
        }
        try {
            return YearMonth.parse(month.trim());
        } catch (DateTimeParseException e) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Month must be in yyyy-MM format, e.g. 2026-06");
        }
    }
}
