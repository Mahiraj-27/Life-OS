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
public class MilestoneResponse {
    private String id;
    private String userId;
    private String goalId;
    private String title;
    private boolean done;
    private String targetDate;
    private Instant createdAt;
    private Instant updatedAt;
}
