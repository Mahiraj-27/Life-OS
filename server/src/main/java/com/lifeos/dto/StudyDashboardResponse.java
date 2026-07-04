package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudyDashboardResponse {
    private List<SubjectResponse> subjects;
    private List<Double> weeklyStudyHours; // Logged hours from Monday to Sunday
    private double totalHoursLogged;
}
