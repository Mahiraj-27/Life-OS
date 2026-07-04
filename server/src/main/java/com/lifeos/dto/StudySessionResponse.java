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
public class StudySessionResponse {
    private String id;
    private String userId;
    private String subjectId;
    private double minutes;
    private Instant loggedAt;
}
