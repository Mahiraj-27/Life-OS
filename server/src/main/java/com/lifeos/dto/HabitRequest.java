package com.lifeos.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class HabitRequest {

    @NotBlank(message = "Habit name is required")
    private String name;

    private String colorKey;

    private String fixedColor;
}
