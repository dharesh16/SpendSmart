package com.spendsmart.backend.dto;

import com.spendsmart.backend.entity.Expense;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

/** Safe view of an expense - never exposes the user (and so never the password hash). */
@Data
@AllArgsConstructor
public class ExpenseResponse {
    private Long id;
    private BigDecimal amount;
    private String description;
    private LocalDate date;
    private Long categoryId;
    private String category;

    public static ExpenseResponse from(Expense e) {
        return new ExpenseResponse(
                e.getId(),
                e.getAmount(),
                e.getDescription(),
                e.getDate(),
                e.getCategory().getId(),
                e.getCategory().getName());
    }
}
