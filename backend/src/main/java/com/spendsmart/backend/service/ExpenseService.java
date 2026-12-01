package com.spendsmart.backend.service;

import com.spendsmart.backend.dto.ExpenseRequest;
import com.spendsmart.backend.dto.ExpenseResponse;
import com.spendsmart.backend.entity.Category;
import com.spendsmart.backend.entity.Expense;
import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.exception.ApiException;
import com.spendsmart.backend.repository.CategoryRepository;
import com.spendsmart.backend.repository.ExpenseRepository;
import com.spendsmart.backend.util.DateUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.YearMonth;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;
    private final UserService userService;

    /**
     * The logged-in user's expenses, newest first, optionally filtered by month (yyyy-MM) and/or category.
     */
    public List<ExpenseResponse> getExpenses(String email, String month, Long categoryId) {
        User user = userService.getByEmail(email);
        YearMonth yearMonth = DateUtil.parseMonth(month);

        return expenseRepository.findByUserIdOrderByDateDescIdDesc(user.getId()).stream()
                .filter(e -> yearMonth == null || YearMonth.from(e.getDate()).equals(yearMonth))
                .filter(e -> categoryId == null || e.getCategory().getId().equals(categoryId))
                .map(ExpenseResponse::from)
                .toList();
    }

    public ExpenseResponse addExpense(String email, ExpenseRequest request) {
        User user = userService.getByEmail(email);

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Category not found"));

        Expense expense = new Expense();
        expense.setAmount(request.getAmount());
        expense.setDescription(request.getDescription() == null ? null : request.getDescription().trim());
        expense.setDate(request.getDate());
        expense.setUser(user);
        expense.setCategory(category);

        return ExpenseResponse.from(expenseRepository.save(expense));
    }

    public void deleteExpense(String email, Long id) {
        User user = userService.getByEmail(email);

        // Looking up by id AND user means other people's expenses look like "not found".
        Expense expense = expenseRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Expense not found"));

        expenseRepository.delete(expense);
    }
}
