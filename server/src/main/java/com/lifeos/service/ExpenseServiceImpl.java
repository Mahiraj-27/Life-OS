package com.lifeos.service;

import com.lifeos.document.Expense;
import com.lifeos.document.User;
import com.lifeos.dto.*;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.ExpenseMapper;
import com.lifeos.repository.ExpenseRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ExpenseServiceImpl implements ExpenseService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ExpenseRepository expenseRepository;

    @Autowired
    private ExpenseMapper expenseMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public ExpensesDashboardResponse getExpensesDashboard(String email) {
        User user = getUserByEmail(email);
        List<Expense> expenses = expenseRepository.findByUserId(user.getId());

        String curMonth = LocalDate.now().toString().substring(0, 7); // YYYY-MM
        List<Expense> currentMonthExpenses = expenses.stream()
                .filter(e -> e.getDate() != null && e.getDate().startsWith(curMonth))
                .collect(Collectors.toList());

        double monthlySpend = currentMonthExpenses.stream()
                .filter(e -> "expense".equals(e.getType()))
                .mapToDouble(Expense::getAmount)
                .sum();

        double monthlyIncome = currentMonthExpenses.stream()
                .filter(e -> "income".equals(e.getType()))
                .mapToDouble(Expense::getAmount)
                .sum();

        // Calculate last 7 days weekly expenses
        List<WeeklyExpenseBar> weeklyExpenses = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            LocalDate d = LocalDate.now().minusDays(i);
            String dayISO = d.toString();
            String dayLabel = d.getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
            double value = expenses.stream()
                    .filter(e -> dayISO.equals(e.getDate()) && "expense".equals(e.getType()))
                    .mapToDouble(Expense::getAmount)
                    .sum();
            weeklyExpenses.add(new WeeklyExpenseBar(dayLabel, value));
        }

        // Calculate spent by category summary
        Map<String, Double> categorySums = new HashMap<>();
        List<Expense> monthSpendOnly = currentMonthExpenses.stream()
                .filter(e -> "expense".equals(e.getType()))
                .collect(Collectors.toList());

        for (Expense e : monthSpendOnly) {
            categorySums.put(e.getCategory(), categorySums.getOrDefault(e.getCategory(), 0.0) + e.getAmount());
        }

        double totalSpend = categorySums.values().stream().mapToDouble(Double::doubleValue).sum();
        double finalTotal = totalSpend == 0.0 ? 1.0 : totalSpend; // Avoid divide by zero

        List<ExpenseSummaryResponse> summaries = categorySums.entrySet().stream()
                .map(entry -> ExpenseSummaryResponse.builder()
                        .name(entry.getKey())
                        .amount(entry.getValue())
                        .pct((int) Math.round((entry.getValue() / finalTotal) * 100))
                        .build())
                .collect(Collectors.toList());

        List<ExpenseResponse> expenseResponses = expenses.stream()
                .map(expenseMapper::toResponse)
                .collect(Collectors.toList());

        return ExpensesDashboardResponse.builder()
                .expenses(expenseResponses)
                .monthlySpend(monthlySpend)
                .monthlyIncome(monthlyIncome)
                .weeklyExpenses(weeklyExpenses)
                .summary(summaries)
                .build();
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public ExpenseResponse createExpense(String email, ExpenseRequest request) {
        User user = getUserByEmail(email);
        Expense expense = expenseMapper.toDocument(request);
        expense.setUserId(user.getId());
        Expense savedExpense = expenseRepository.save(expense);

        // Reward +10 XP for daily financial tracking
        user.setXp(user.getXp() + 10);
        user.setLevel((user.getXp() / 500) + 1);
        userRepository.save(user);

        return expenseMapper.toResponse(savedExpense);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public ExpenseResponse updateExpense(String email, String expenseId, ExpenseRequest request) {
        User user = getUserByEmail(email);
        Expense expense = expenseRepository.findByIdAndUserId(expenseId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with ID: " + expenseId));

        expenseMapper.updateDocumentFromRequest(request, expense);
        Expense updatedExpense = expenseRepository.save(expense);
        return expenseMapper.toResponse(updatedExpense);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public void deleteExpense(String email, String expenseId) {
        User user = getUserByEmail(email);
        Expense expense = expenseRepository.findByIdAndUserId(expenseId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with ID: " + expenseId));

        expenseRepository.delete(expense);
    }

    @Override
    public byte[] exportExpensesToCsv(String email) {
        User user = getUserByEmail(email);
        List<Expense> expenses = expenseRepository.findByUserId(user.getId());

        StringBuilder csvBuilder = new StringBuilder();
        csvBuilder.append("ID,Title,Amount,Category,Type,Date,Note\n");

        for (Expense e : expenses) {
            csvBuilder.append(e.getId()).append(",")
                    .append(e.getTitle().replace(",", " ")).append(",")
                    .append(e.getAmount()).append(",")
                    .append(e.getCategory()).append(",")
                    .append(e.getType()).append(",")
                    .append(e.getDate()).append(",")
                    .append(e.getNote() != null ? e.getNote().replace(",", " ") : "").append("\n");
        }

        return csvBuilder.toString().getBytes();
    }
}
