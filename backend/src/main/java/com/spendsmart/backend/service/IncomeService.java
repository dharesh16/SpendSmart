package com.spendsmart.backend.service;

import com.spendsmart.backend.dto.IncomeRequest;
import com.spendsmart.backend.dto.IncomeResponse;
import com.spendsmart.backend.entity.Income;
import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.exception.ApiException;
import com.spendsmart.backend.repository.IncomeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final UserService userService;

    public List<IncomeResponse> getIncomes(String email) {
        User user = userService.getByEmail(email);
        return incomeRepository.findByUserIdOrderByDateDescIdDesc(user.getId()).stream()
                .map(IncomeResponse::from)
                .toList();
    }

    public IncomeResponse addIncome(String email, IncomeRequest request) {
        User user = userService.getByEmail(email);

        Income income = new Income();
        income.setAmount(request.getAmount());
        income.setDescription(request.getDescription() == null ? null : request.getDescription().trim());
        income.setDate(request.getDate());
        income.setUser(user);

        return IncomeResponse.from(incomeRepository.save(income));
    }

    public void deleteIncome(String email, Long id) {
        User user = userService.getByEmail(email);

        Income income = incomeRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Income not found"));

        incomeRepository.delete(income);
    }
}
