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
public class TaskResponse {
    private String id;
    private String userId;
    private String title;
    private String priority;
    private String status;
    private String tag;
    private String dueDate;
    private boolean done;
    private String description;
    private Instant createdAt;
    private Instant updatedAt;
}
