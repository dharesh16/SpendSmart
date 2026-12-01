package com.spendsmart.backend.controller;

import com.spendsmart.backend.dto.IncomeRequest;
import com.spendsmart.backend.dto.IncomeResponse;
import com.spendsmart.backend.service.IncomeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/incomes")
@RequiredArgsConstructor
public class IncomeController {

    private final IncomeService incomeService;

    @GetMapping
    public ResponseEntity<List<IncomeResponse>> getIncomes(Principal principal) {
        return ResponseEntity.ok(incomeService.getIncomes(principal.getName()));
    }

    @PostMapping
    public ResponseEntity<IncomeResponse> addIncome(Principal principal,
                                                    @Valid @RequestBody IncomeRequest request) {
        return ResponseEntity.ok(incomeService.addIncome(principal.getName(), request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteIncome(Principal principal, @PathVariable Long id) {
        incomeService.deleteIncome(principal.getName(), id);
        return ResponseEntity.ok(Map.of("message", "Income deleted successfully"));
    }
}
