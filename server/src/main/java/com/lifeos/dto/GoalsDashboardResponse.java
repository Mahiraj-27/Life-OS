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
public class GoalsDashboardResponse {
    private int placementScore;
    private List<GoalResponse> goals;
    private List<MilestoneResponse> milestones;
    private List<SkillResponse> skills;
}
