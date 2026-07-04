package com.lifeos.service;

import com.lifeos.dto.HabitRequest;
import com.lifeos.dto.HabitResponse;

import java.util.List;

public interface HabitService {
    List<HabitResponse> getHabits(String email);
    HabitResponse createHabit(String email, HabitRequest request);
    HabitResponse toggleHabit(String email, String habitId);
    void deleteHabit(String email, String habitId);
}
