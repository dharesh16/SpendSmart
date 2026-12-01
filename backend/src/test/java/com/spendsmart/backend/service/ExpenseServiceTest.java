package com.spendsmart.backend.service;

import com.spendsmart.backend.dto.ExpenseRequest;
import com.spendsmart.backend.dto.ExpenseResponse;
import com.spendsmart.backend.entity.Category;
import com.spendsmart.backend.entity.Expense;
import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.exception.ApiException;
import com.spendsmart.backend.repository.CategoryRepository;
import com.spendsmart.backend.repository.ExpenseRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ExpenseServiceTest {

    @Mock private ExpenseRepository expenseRepository;
    @Mock private CategoryRepository categoryRepository;
    @Mock private UserService userService;

    @InjectMocks private ExpenseService expenseService;

    private User user;
    private Category food;
    private Category travel;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setEmail("asha@example.com");

        food = category(1L, "Food");
        travel = category(2L, "Travel");
    }

    @Test
    void addExpenseIsOwnedByTheLoggedInUser() {
        when(userService.getByEmail("asha@example.com")).thenReturn(user);
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(food));
        when(expenseRepository.save(any(Expense.class))).thenAnswer(inv -> {
            Expense e = inv.getArgument(0);
            e.setId(10L);
            return e;
        });

        ExpenseRequest request = new ExpenseRequest();
        request.setAmount(new BigDecimal("120.50"));
        request.setDescription("  Lunch  ");
        request.setDate(LocalDate.of(2026, 6, 8));
        request.setCategoryId(1L);

        ExpenseResponse response = expenseService.addExpense("asha@example.com", request);

        assertEquals(10L, response.getId());
        assertEquals("Lunch", response.getDescription());
        assertEquals("Food", response.getCategory());

        ArgumentCaptor<Expense> captor = ArgumentCaptor.forClass(Expense.class);
        verify(expenseRepository).save(captor.capture());
        assertSame(user, captor.getValue().getUser());
        assertSame(food, captor.getValue().getCategory());
    }

    @Test
    void addExpenseWithUnknownCategoryIsABadRequest() {
        when(userService.getByEmail("asha@example.com")).thenReturn(user);
        when(categoryRepository.findById(99L)).thenReturn(Optional.empty());

        ExpenseRequest request = new ExpenseRequest();
        request.setAmount(BigDecimal.TEN);
        request.setDate(LocalDate.of(2026, 6, 8));
        request.setCategoryId(99L);

        ApiException ex = assertThrows(ApiException.class,
                () -> expenseService.addExpense("asha@example.com", request));

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
        verify(expenseRepository, never()).save(any());
    }

    @Test
    void deletingSomeoneElsesExpenseLooksLikeNotFound() {
        when(userService.getByEmail("asha@example.com")).thenReturn(user);
        when(expenseRepository.findByIdAndUserId(5L, 1L)).thenReturn(Optional.empty());

        ApiException ex = assertThrows(ApiException.class,
                () -> expenseService.deleteExpense("asha@example.com", 5L));

        assertEquals(HttpStatus.NOT_FOUND, ex.getStatus());
        verify(expenseRepository, never()).delete(any());
    }

    @Test
    void deleteRemovesTheUsersOwnExpense() {
        Expense mine = expense(5L, "50", LocalDate.of(2026, 6, 7), travel);
        when(userService.getByEmail("asha@example.com")).thenReturn(user);
        when(expenseRepository.findByIdAndUserId(5L, 1L)).thenReturn(Optional.of(mine));

        expenseService.deleteExpense("asha@example.com", 5L);

        verify(expenseRepository).delete(mine);
    }

    @Test
    void filtersByMonthAndCategory() {
        when(userService.getByEmail("asha@example.com")).thenReturn(user);
        when(expenseRepository.findByUserIdOrderByDateDescIdDesc(1L)).thenReturn(List.of(
                expense(1L, "120", LocalDate.of(2026, 6, 8), food),
                expense(2L, "50", LocalDate.of(2026, 6, 7), travel),
                expense(3L, "600", LocalDate.of(2026, 5, 20), food)));

        assertEquals(3, expenseService.getExpenses("asha@example.com", null, null).size());
        assertEquals(2, expenseService.getExpenses("asha@example.com", "2026-06", null).size());
        assertEquals(2, expenseService.getExpenses("asha@example.com", null, 1L).size());

        List<ExpenseResponse> both = expenseService.getExpenses("asha@example.com", "2026-06", 1L);
        assertEquals(1, both.size());
        assertEquals(1L, both.get(0).getId());
    }

    @Test
    void badMonthFormatIsABadRequest() {
        when(userService.getByEmail("asha@example.com")).thenReturn(user);

        ApiException ex = assertThrows(ApiException.class,
                () -> expenseService.getExpenses("asha@example.com", "June", null));

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    private Category category(Long id, String name) {
        Category c = new Category();
        c.setId(id);
        c.setName(name);
        return c;
    }

    private Expense expense(Long id, String amount, LocalDate date, Category category) {
        Expense e = new Expense();
        e.setId(id);
        e.setAmount(new BigDecimal(amount));
        e.setDate(date);
        e.setCategory(category);
        e.setUser(user);
        return e;
    }
}
