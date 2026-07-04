package com.lifeos.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AIChatRequest {

    @NotBlank(message = "Message text is required")
    private String text;
}
