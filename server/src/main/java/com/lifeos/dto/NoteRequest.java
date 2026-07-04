package com.lifeos.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class NoteRequest {

    @NotBlank(message = "Note title is required")
    private String title;

    private String content;

    private String tag;

    private String colorKey;
}
