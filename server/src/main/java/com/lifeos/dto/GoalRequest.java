package com.lifeos.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class GoalRequest {

    @NotBlank(message = "Goal title is required")
    private String title;

    @NotBlank(message = "Category is required")
    private String category;

    @Min(0)
    @Max(100)
    private int progress;

    private String colorKey;

    private String fixedColor;

    private String icon;

    private boolean completed;

    private String targetDate;
}
