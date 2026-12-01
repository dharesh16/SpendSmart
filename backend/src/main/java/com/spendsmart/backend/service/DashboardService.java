package com.spendsmart.backend.service;

import com.spendsmart.backend.dto.SummaryResponse;
import com.spendsmart.backend.dto.SummaryResponse.MonthlyTotal;
import com.spendsmart.backend.entity.Category;
import com.spendsmart.backend.entity.Expense;
import com.spendsmart.backend.entity.Income;
import com.spendsmart.backend.entity.User;
import com.spendsmart.backend.repository.CategoryRepository;
import com.spendsmart.backend.repository.ExpenseRepository;
import com.spendsmart.backend.repository.IncomeRepository;
import com.spendsmart.backend.util.DateUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ExpenseRepository expenseRepository;
    private final IncomeRepository incomeRepository;
    private final CategoryRepository categoryRepository;
    private final UserService userService;

    /**
     * Totals + chart data for one user.
     *
     * @param month optional "yyyy-MM". When given, the cards and the category totals cover only that month.
     *              The monthly comparison always covers every month so the bar chart stays useful.
     */
    public SummaryResponse getSummary(String email, String month) {
        User user = userService.getByEmail(email);
        YearMonth selected = DateUtil.parseMonth(month);

        List<Expense> allExpenses = expenseRepository.findByUserId(user.getId());
        List<Income> allIncomes = incomeRepository.findByUserId(user.getId());

        List<Expense> expenses = selected == null ? allExpenses : allExpenses.stream()
                .filter(e -> YearMonth.from(e.getDate()).equals(selected)).toList();
        List<Income> incomes = selected == null ? allIncomes : allIncomes.stream()
                .filter(i -> YearMonth.from(i.getDate()).equals(selected)).toList();

        BigDecimal totalExpense = sum(expenses.stream().map(Expense::getAmount));
        BigDecimal totalIncome = sum(incomes.stream().map(Income::getAmount));

        return new SummaryResponse(
                totalIncome,
                totalExpense,
                totalIncome.subtract(totalExpense),
                categoryTotals(expenses),
                monthlyTotals(allExpenses, allIncomes));
    }

    private Map<String, BigDecimal> categoryTotals(List<Expense> expenses) {
        Map<String, BigDecimal> totals = new LinkedHashMap<>();
        categoryRepository.findAll().stream()
                .sorted(Comparator.comparing(Category::getId))
                .forEach(c -> totals.put(c.getName(), BigDecimal.ZERO));

        for (Expense e : expenses) {
            totals.merge(e.getCategory().getName(), e.getAmount(), BigDecimal::add);
        }
        return totals;
    }

    private List<MonthlyTotal> monthlyTotals(List<Expense> expenses, List<Income> incomes) {
        Map<YearMonth, BigDecimal> expenseByMonth = expenses.stream().collect(Collectors.groupingBy(
                e -> YearMonth.from(e.getDate()), TreeMap::new,
                Collectors.reducing(BigDecimal.ZERO, Expense::getAmount, BigDecimal::add)));

        Map<YearMonth, BigDecimal> incomeByMonth = incomes.stream().collect(Collectors.groupingBy(
                i -> YearMonth.from(i.getDate()), TreeMap::new,
                Collectors.reducing(BigDecimal.ZERO, Income::getAmount, BigDecimal::add)));

        Set<YearMonth> months = new TreeSet<>();
        months.addAll(expenseByMonth.keySet());
        months.addAll(incomeByMonth.keySet());

        return months.stream()
                .map(m -> new MonthlyTotal(
                        m.toString(),
                        expenseByMonth.getOrDefault(m, BigDecimal.ZERO),
                        incomeByMonth.getOrDefault(m, BigDecimal.ZERO)))
                .toList();
    }

    private BigDecimal sum(java.util.stream.Stream<BigDecimal> values) {
        return values.reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
