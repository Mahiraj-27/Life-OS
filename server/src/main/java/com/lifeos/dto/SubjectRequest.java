package com.lifeos.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SubjectRequest {

    @NotBlank(message = "Subject name is required")
    private String name;

    @Min(0)
    private double targetHours;

    private String colorKey;

    private String fixedColor;
}
