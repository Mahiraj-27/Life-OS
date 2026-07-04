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
public class DashboardStatsResponse {
    private int lifeScore;
    private int tasksCompleted;
    private int tasksTotal;
    private double studyHoursToday;
    private double studyHoursTarget;
    private int topHabitStreak;
    private double monthlySpend;
    private double monthlyIncome;
    
    private int productivityPct;
    private int learningPct;
    private int healthPct;
    private int financePct;
    
    private List<Double> taskHistory;
    private List<Double> studyHistory;
    private List<Double> habitHistory;
    private List<Double> spendHistory;
}
