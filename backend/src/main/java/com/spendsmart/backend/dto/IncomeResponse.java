package com.spendsmart.backend.dto;

import com.spendsmart.backend.entity.Income;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
public class IncomeResponse {
    private Long id;
    private BigDecimal amount;
    private String description;
    private LocalDate date;

    public static IncomeResponse from(Income i) {
        return new IncomeResponse(i.getId(), i.getAmount(), i.getDescription(), i.getDate());
    }
}
