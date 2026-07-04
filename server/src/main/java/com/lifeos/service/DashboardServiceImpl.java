package com.lifeos.service;

import com.lifeos.document.*;
import com.lifeos.dto.DashboardStatsResponse;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    @Autowired
    private StudySessionRepository studySessionRepository;

    @Autowired
    private ExpenseRepository expenseRepository;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    private double round(double val) {
        return Math.round(val * 10.0) / 10.0;
    }

    @Override
    @org.springframework.cache.annotation.Cacheable(value = "dashboard", key = "#email")
    public DashboardStatsResponse getDashboardStats(String email) {
        User user = getUserByEmail(email);
        String userId = user.getId();
        String today = LocalDate.now().toString(); // YYYY-MM-DD
        String curMonth = LocalDate.now().toString().substring(0, 7); // YYYY-MM

        // 1. Task counts for today
        List<Task> userTasks = taskRepository.findByUserId(userId);
        List<Task> todayTasks = userTasks.stream()
                .filter(t -> today.equals(t.getDueDate()))
                .collect(Collectors.toList());
        int tasksTotal = todayTasks.size();
        int tasksCompleted = (int) todayTasks.stream().filter(Task::isDone).count();

        // 2. Study hours for today
        Instant startOfToday = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant();
        Instant endOfToday = LocalDate.now().atTime(23, 59, 59).atZone(ZoneId.systemDefault()).toInstant();
        List<StudySession> todaySessions = studySessionRepository.findByUserIdAndLoggedAtBetween(userId, startOfToday, endOfToday);
        double studyHoursToday = round(todaySessions.stream().mapToDouble(StudySession::getMinutes).sum() / 60.0);
        double studyHoursTarget = 5.0;

        // 3. Top habit streak
        List<Habit> habits = habitRepository.findByUserId(userId);
        int topHabitStreak = habits.stream()
                .mapToInt(Habit::getCurrentStreak)
                .max()
                .orElse(0);

        // 4. Monthly Budget aggregates
        List<Expense> expenses = expenseRepository.findByUserId(userId);
        List<Expense> monthlyExpenses = expenses.stream()
                .filter(e -> e.getDate() != null && e.getDate().startsWith(curMonth))
                .collect(Collectors.toList());

        double monthlySpend = monthlyExpenses.stream()
                .filter(e -> "expense".equals(e.getType()))
                .mapToDouble(Expense::getAmount)
                .sum();

        double monthlyIncome = monthlyExpenses.stream()
                .filter(e -> "income".equals(e.getType()))
                .mapToDouble(Expense::getAmount)
                .sum();
        if (monthlyIncome == 0.0) {
            monthlyIncome = 15000.0; // Default budget baseline in client
        }

        // 5. Component Percentages
        // A. Productivity
        int productivityPct = 70;
        if (tasksTotal > 0) {
            productivityPct = (int) Math.round((tasksCompleted / (double) tasksTotal) * 100.0);
        }

        // B. Learning
        List<Subject> subjects = subjectRepository.findByUserId(userId);
        int learningPct = 60;
        if (!subjects.isEmpty()) {
            double sumPct = 0.0;
            for (Subject sub : subjects) {
                double target = sub.getTargetHours() == 0.0 ? 1.0 : sub.getTargetHours();
                sumPct += Math.min(sub.getHoursLogged() / target, 1.0) * 100.0;
            }
            learningPct = (int) Math.round(sumPct / subjects.size());
        }

        // C. Health
        int healthPct = 70;
        if (!habits.isEmpty()) {
            double totalHabPct = 0.0;
            for (Habit h : habits) {
                if (h.getHistory() != null) {
                    totalHabPct += Math.min(100.0, Math.round((h.getHistory().size() / 30.0) * 100.0));
                }
            }
            healthPct = (int) Math.round(totalHabPct / habits.size());
        }

        // D. Finance
        int financePct = 50;
        if (monthlyIncome > 0.0) {
            double ratio = monthlySpend / monthlyIncome;
            if (ratio <= 0.5) financePct = 100;
            else if (ratio <= 0.7) financePct = 85;
            else if (ratio <= 0.9) financePct = 65;
            else financePct = 40;
        }

        // E. Overall Life Score
        int lifeScore = (int) Math.round(productivityPct * 0.30 + learningPct * 0.30 + healthPct * 0.25 + financePct * 0.15);
        lifeScore = Math.min(100, Math.max(0, lifeScore));

        // 6. Generate 7-day sparkline histories
        List<Double> taskHistory = new ArrayList<>();
        List<Double> studyHistory = new ArrayList<>();
        List<Double> habitHistory = new ArrayList<>();
        List<Double> spendHistory = new ArrayList<>();

        for (int i = 6; i >= 0; i--) {
            LocalDate d = LocalDate.now().minusDays(i);
            String dateStr = d.toString();

            // Task history: tasks completed on that day
            long doneCount = userTasks.stream()
                    .filter(t -> dateStr.equals(t.getDueDate()) && t.isDone())
                    .count();
            taskHistory.add((double) doneCount);

            // Study history: study hours on that day
            Instant start = d.atStartOfDay(ZoneId.systemDefault()).toInstant();
            Instant end = d.atTime(23, 59, 59).atZone(ZoneId.systemDefault()).toInstant();
            List<StudySession> sessions = studySessionRepository.findByUserIdAndLoggedAtBetween(userId, start, end);
            studyHistory.add(round(sessions.stream().mapToDouble(StudySession::getMinutes).sum() / 60.0));

            // Habit history: completed habits on that day
            long completedHabitsCount = habits.stream()
                    .filter(h -> h.getHistory() != null && h.getHistory().contains(dateStr))
                    .count();
            habitHistory.add((double) completedHabitsCount);

            // Spend history: expenses on that day (divided by 1000 for chart scaling)
            double dailySpend = expenses.stream()
                    .filter(e -> dateStr.equals(e.getDate()) && "expense".equals(e.getType()))
                    .mapToDouble(Expense::getAmount)
                    .sum();
            spendHistory.add(round(dailySpend / 1000.0));
        }

        // Add today's current values to make history sparklines live
        taskHistory.set(6, (double) tasksCompleted);
        studyHistory.set(6, studyHoursToday);
        spendHistory.set(6, round(monthlySpend / 1000.0));

        return DashboardStatsResponse.builder()
                .lifeScore(lifeScore)
                .tasksCompleted(tasksCompleted)
                .tasksTotal(tasksTotal)
                .studyHoursToday(studyHoursToday)
                .studyHoursTarget(studyHoursTarget)
                .topHabitStreak(topHabitStreak)
                .monthlySpend(monthlySpend)
                .monthlyIncome(monthlyIncome)
                .productivityPct(productivityPct)
                .learningPct(learningPct)
                .healthPct(healthPct)
                .financePct(financePct)
                .taskHistory(taskHistory)
                .studyHistory(studyHistory)
                .habitHistory(habitHistory)
                .spendHistory(spendHistory)
                .build();
    }
}
