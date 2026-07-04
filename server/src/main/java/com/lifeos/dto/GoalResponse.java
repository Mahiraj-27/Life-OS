package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GoalResponse {
    private String id;
    private String userId;
    private String title;
    private String category;
    private int progress;
    private String colorKey;
    private String fixedColor;
    private String icon;
    private boolean completed;
    private String targetDate;
    private Instant createdAt;
    private Instant updatedAt;
}
