package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HabitResponse {
    private String id;
    private String userId;
    private String name;
    private String colorKey;
    private String fixedColor;
    private int currentStreak;
    private int bestStreak;
    private List<String> history;
    private boolean completedToday;
    private int completionPct;
    private Instant createdAt;
    private Instant updatedAt;
}
