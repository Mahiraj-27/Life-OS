package com.lifeos.service;

import com.lifeos.dto.ExpenseRequest;
import com.lifeos.dto.ExpenseResponse;
import com.lifeos.dto.ExpensesDashboardResponse;

public interface ExpenseService {
    ExpensesDashboardResponse getExpensesDashboard(String email);
    ExpenseResponse createExpense(String email, ExpenseRequest request);
    ExpenseResponse updateExpense(String email, String expenseId, ExpenseRequest request);
    void deleteExpense(String email, String expenseId);
    byte[] exportExpensesToCsv(String email);
}
