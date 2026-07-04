package com.lifeos.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class TaskRequest {

    @NotBlank(message = "Task title is required")
    private String title;

    @NotBlank(message = "Priority is required")
    @Pattern(regexp = "high|med|low", message = "Priority must be either high, med, or low")
    private String priority;

    @NotBlank(message = "Status is required")
    @Pattern(regexp = "Todo|In Progress|Done", message = "Status must be either Todo, In Progress, or Done")
    private String status;

    private String tag;

    private String dueDate; // YYYY-MM-DD format

    private boolean done;

    private String description;
}
