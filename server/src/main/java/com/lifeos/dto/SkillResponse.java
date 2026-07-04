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
public class SkillResponse {
    private String id;
    private String userId;
    private String name;
    private int progress;
    private String colorKey;
    private String fixedColor;
    private Instant createdAt;
    private Instant updatedAt;
}
