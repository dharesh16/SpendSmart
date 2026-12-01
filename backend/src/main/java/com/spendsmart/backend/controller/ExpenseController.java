package com.spendsmart.backend.controller;

import com.spendsmart.backend.dto.ExpenseRequest;
import com.spendsmart.backend.dto.ExpenseResponse;
import com.spendsmart.backend.service.ExpenseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

/** Every endpoint works on the logged-in user's own expenses only (identified by the JWT). */
@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseService expenseService;

    /** GET /api/expenses?month=2026-06&categoryId=1  (both filters optional) */
    @GetMapping
    public ResponseEntity<List<ExpenseResponse>> getExpenses(
            Principal principal,
            @RequestParam(required = false) String month,
            @RequestParam(required = false) Long categoryId) {
        return ResponseEntity.ok(expenseService.getExpenses(principal.getName(), month, categoryId));
    }

    @PostMapping
    public ResponseEntity<ExpenseResponse> addExpense(Principal principal,
                                                      @Valid @RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(expenseService.addExpense(principal.getName(), request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteExpense(Principal principal, @PathVariable Long id) {
        expenseService.deleteExpense(principal.getName(), id);
        return ResponseEntity.ok(Map.of("message", "Expense deleted successfully"));
    }
}
