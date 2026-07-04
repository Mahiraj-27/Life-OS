package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExpensesDashboardResponse {
    private List<ExpenseResponse> expenses;
    private double monthlySpend;
    private double monthlyIncome;
    private List<WeeklyExpenseBar> weeklyExpenses;
    private List<ExpenseSummaryResponse> summary;
}
