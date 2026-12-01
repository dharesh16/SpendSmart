package com.spendsmart.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/** Everything the dashboard needs in one call. */
@Data
@AllArgsConstructor
public class SummaryResponse {

    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private BigDecimal balance;

    /** Category name -> total spent (all four categories are always present, even if 0). Feeds the pie chart. */
    private Map<String, BigDecimal> categoryTotals;

    /** One entry per month that has any data, oldest first. Feeds the bar chart. Never filtered by month. */
    private List<MonthlyTotal> monthlyTotals;

    @Data
    @AllArgsConstructor
    public static class MonthlyTotal {
        private String month;      // yyyy-MM
        private BigDecimal expense;
        private BigDecimal income;
    }
}
