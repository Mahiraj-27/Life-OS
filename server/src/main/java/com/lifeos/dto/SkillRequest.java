package com.lifeos.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SkillRequest {

    @NotBlank(message = "Skill name is required")
    private String name;

    @Min(0)
    @Max(100)
    private int progress;

    private String colorKey;

    private String fixedColor;
}
