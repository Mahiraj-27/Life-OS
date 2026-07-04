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
public class SubjectResponse {
    private String id;
    private String userId;
    private String name;
    private double hoursLogged;
    private double targetHours;
    private String colorKey;
    private String fixedColor;
    private double todayHours;
    private Instant createdAt;
    private Instant updatedAt;
}
