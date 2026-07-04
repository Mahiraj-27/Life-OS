package com.lifeos.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class StudySessionRequest {

    @NotBlank(message = "Subject ID is required")
    private String subjectId;

    @Min(1)
    private double minutes;
}
