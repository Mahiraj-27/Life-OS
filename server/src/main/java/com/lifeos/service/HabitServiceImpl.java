package com.lifeos.service;

import com.lifeos.document.Habit;
import com.lifeos.document.User;
import com.lifeos.dto.HabitRequest;
import com.lifeos.dto.HabitResponse;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.HabitMapper;
import com.lifeos.repository.HabitRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class HabitServiceImpl implements HabitService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private HabitMapper habitMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public List<HabitResponse> getHabits(String email) {
        User user = getUserByEmail(email);
        return habitRepository.findByUserId(user.getId()).stream()
                .map(habitMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public HabitResponse createHabit(String email, HabitRequest request) {
        User user = getUserByEmail(email);
        Habit habit = habitMapper.toDocument(request);
        habit.setUserId(user.getId());
        habit.setHistory(new ArrayList<>());
        habit.setCurrentStreak(0);
        habit.setBestStreak(0);
        
        Habit savedHabit = habitRepository.save(habit);
        return habitMapper.toResponse(savedHabit);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public HabitResponse toggleHabit(String email, String habitId) {
        User user = getUserByEmail(email);
        Habit habit = habitRepository.findByIdAndUserId(habitId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found with ID: " + habitId));

        String today = LocalDate.now(ZoneId.systemDefault()).toString();
        List<String> history = habit.getHistory();
        if (history == null) {
            history = new ArrayList<>();
        }

        boolean alreadyDone = history.contains(today);
        if (alreadyDone) {
            history.remove(today);
            habit.setCurrentStreak(Math.max(habit.getCurrentStreak() - 1, 0));
            user.setXp(Math.max(user.getXp() - 15, 0));
        } else {
            history.add(today);
            habit.setCurrentStreak(habit.getCurrentStreak() + 1);
            habit.setBestStreak(Math.max(habit.getCurrentStreak(), habit.getBestStreak()));
            user.setXp(user.getXp() + 15);
        }

        user.setLevel((user.getXp() / 500) + 1);
        userRepository.save(user);

        habit.setHistory(history);
        Habit updatedHabit = habitRepository.save(habit);

        return habitMapper.toResponse(updatedHabit);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public void deleteHabit(String email, String habitId) {
        User user = getUserByEmail(email);
        Habit habit = habitRepository.findByIdAndUserId(habitId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found with ID: " + habitId));

        habitRepository.delete(habit);
    }
}
