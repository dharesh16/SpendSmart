package com.spendsmart.backend.service;

import com.spendsmart.backend.dto.SummaryResponse;
import com.spendsmart.backend.entity.Category;
import com.spendsmart.backend.entity.Expense;
import com.spendsmart.backend.entity.Income;
import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.repository.CategoryRepository;
import com.spendsmart.backend.repository.ExpenseRepository;
import com.spendsmart.backend.repository.IncomeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock private ExpenseRepository expenseRepository;
    @Mock private IncomeRepository incomeRepository;
    @Mock private CategoryRepository categoryRepository;
    @Mock private UserService userService;

    @InjectMocks private DashboardService dashboardService;

    private User user;
    private Category food, travel, bills, others;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);

        food = category(1L, "Food");
        travel = category(2L, "Travel");
        bills = category(3L, "Bills");
        others = category(4L, "Others");

        when(userService.getByEmail("asha@example.com")).thenReturn(user);
        when(categoryRepository.findAll()).thenReturn(List.of(food, travel, bills, others));
        when(expenseRepository.findByUserId(1L)).thenReturn(List.of(
                expense("120", LocalDate.of(2026, 6, 8), food),
                expense("50", LocalDate.of(2026, 6, 7), travel),
                expense("800", LocalDate.of(2026, 6, 6), bills),
                expense("600", LocalDate.of(2026, 5, 20), food)));
        when(incomeRepository.findByUserId(1L)).thenReturn(List.of(
                income("5000", LocalDate.of(2026, 6, 1)),
                income("4000", LocalDate.of(2026, 5, 1))));
    }

    @Test
    void allTimeSummary() {
        SummaryResponse s = dashboardService.getSummary("asha@example.com", null);

        assertEquals(0, new BigDecimal("9000").compareTo(s.getTotalIncome()));
        assertEquals(0, new BigDecimal("1570").compareTo(s.getTotalExpense()));
        assertEquals(0, new BigDecimal("7430").compareTo(s.getBalance()));

        // all four categories are always present, in id order
        assertEquals(List.of("Food", "Travel", "Bills", "Others"), List.copyOf(s.getCategoryTotals().keySet()));
        assertEquals(0, new BigDecimal("720").compareTo(s.getCategoryTotals().get("Food")));
        assertEquals(0, BigDecimal.ZERO.compareTo(s.getCategoryTotals().get("Others")));
    }

    @Test
    void monthFilterScopesCardsAndPieButNotTheBarChart() {
        SummaryResponse s = dashboardService.getSummary("asha@example.com", "2026-06");

        assertEquals(0, new BigDecimal("5000").compareTo(s.getTotalIncome()));
        assertEquals(0, new BigDecimal("970").compareTo(s.getTotalExpense()));
        assertEquals(0, new BigDecimal("4030").compareTo(s.getBalance()));
        assertEquals(0, new BigDecimal("120").compareTo(s.getCategoryTotals().get("Food")));

        // still both months, oldest first
        assertEquals(2, s.getMonthlyTotals().size());
        assertEquals("2026-05", s.getMonthlyTotals().get(0).getMonth());
        assertEquals("2026-06", s.getMonthlyTotals().get(1).getMonth());
        assertEquals(0, new BigDecimal("600").compareTo(s.getMonthlyTotals().get(0).getExpense()));
        assertEquals(0, new BigDecimal("5000").compareTo(s.getMonthlyTotals().get(1).getIncome()));
    }

    private Category category(Long id, String name) {
        Category c = new Category();
        c.setId(id);
        c.setName(name);
        return c;
    }

    private Expense expense(String amount, LocalDate date, Category category) {
        Expense e = new Expense();
        e.setAmount(new BigDecimal(amount));
        e.setDate(date);
        e.setCategory(category);
        e.setUser(user);
        return e;
    }

    private Income income(String amount, LocalDate date) {
        Income i = new Income();
        i.setAmount(new BigDecimal(amount));
        i.setDate(date);
        i.setUser(user);
        return i;
    }
}
