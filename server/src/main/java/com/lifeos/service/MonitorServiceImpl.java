package com.lifeos.service;

import com.lifeos.document.Expense;
import com.lifeos.document.MonitorTarget;
import com.lifeos.document.StudySession;
import com.lifeos.document.User;
import com.lifeos.dto.MonitorTargetRequest;
import com.lifeos.dto.MonitorTargetResponse;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.MonitorTargetMapper;
import com.lifeos.repository.ExpenseRepository;
import com.lifeos.repository.MonitorTargetRepository;
import com.lifeos.repository.StudySessionRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MonitorServiceImpl implements MonitorService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MonitorTargetRepository monitorTargetRepository;

    @Autowired
    private StudySessionRepository studySessionRepository;

    @Autowired
    private ExpenseRepository expenseRepository;

    @Autowired
    private MonitorTargetMapper monitorTargetMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public List<MonitorTargetResponse> getMonitorTargets(String email) {
        User user = getUserByEmail(email);
        List<MonitorTarget> targets = monitorTargetRepository.findByUserId(user.getId());

        if (targets.isEmpty()) {
            targets = seedDefaultTargets(user.getId());
        }

        String today = LocalDate.now().toString(); // YYYY-MM-DD
        Instant startOfToday = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant();
        Instant endOfToday = LocalDate.now().atTime(23, 59, 59).atZone(ZoneId.systemDefault()).toInstant();

        // Sync 1: Study Hours
        List<StudySession> todaySessions = studySessionRepository.findByUserIdAndLoggedAtBetween(user.getId(), startOfToday, endOfToday);
        double studyHoursToday = todaySessions.stream().mapToDouble(StudySession::getMinutes).sum() / 60.0;
        studyHoursToday = Math.round(studyHoursToday * 10.0) / 10.0;

        // Sync 2: Daily Expenses
        List<Expense> todayExpenses = expenseRepository.findByUserId(user.getId()).stream()
                .filter(e -> today.equals(e.getDate()) && "expense".equals(e.getType()))
                .collect(Collectors.toList());
        double dailyExpensesToday = todayExpenses.stream().mapToDouble(Expense::getAmount).sum();

        for (MonitorTarget target : targets) {
            if ("Study Hours".equalsIgnoreCase(target.getLabel())) {
                target.setDone(studyHoursToday);
                monitorTargetRepository.save(target);
            } else if ("Daily Expenses".equalsIgnoreCase(target.getLabel())) {
                target.setDone(dailyExpensesToday);
                monitorTargetRepository.save(target);
            }
        }

        return targets.stream()
                .map(monitorTargetMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public MonitorTargetResponse updateMonitorTarget(String email, String targetId, MonitorTargetRequest request) {
        User user = getUserByEmail(email);
        MonitorTarget target = monitorTargetRepository.findByIdAndUserId(targetId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Monitor target not found with ID: " + targetId));

        target.setTarget(request.getTarget());
        
        if (!"Study Hours".equalsIgnoreCase(target.getLabel()) && !"Daily Expenses".equalsIgnoreCase(target.getLabel())) {
            target.setDone(request.getDone());
        }

        MonitorTarget updatedTarget = monitorTargetRepository.save(target);
        return monitorTargetMapper.toResponse(updatedTarget);
    }

    private List<MonitorTarget> seedDefaultTargets(String userId) {
        List<MonitorTarget> defaults = Arrays.asList(
                MonitorTarget.builder().userId(userId).label("Study Hours").target(5.0).done(0.0).unit("hrs").colorKey("accentBlue").icon("📖").build(),
                MonitorTarget.builder().userId(userId).label("Coding Hours").target(3.0).done(0.0).unit("hrs").colorKey("accent").icon("💻").build(),
                MonitorTarget.builder().userId(userId).label("Reading").target(45.0).done(0.0).unit("min").colorKey("accentEmerald").icon("📚").build(),
                MonitorTarget.builder().userId(userId).label("Walking").target(5.0).done(0.0).unit("km").fixedColor("#f59e0b").icon("🚶").build(),
                MonitorTarget.builder().userId(userId).label("Daily Expenses").target(400.0).done(0.0).unit("₹").colorKey("accentPink").icon("💸").build(),
                MonitorTarget.builder().userId(userId).label("Screen Time").target(4.0).done(0.0).unit("hrs").fixedColor("#ef4444").icon("📱").build()
        );
        return monitorTargetRepository.saveAll(defaults);
    }
}
