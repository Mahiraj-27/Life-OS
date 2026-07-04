package com.lifeos.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MilestoneRequest {
    private String goalId;

    @NotBlank(message = "Milestone title is required")
    private String title;

    private boolean done;

    private String targetDate;
}
