package com.lifeos.service;

import com.lifeos.dto.*;

public interface GoalService {
    GoalsDashboardResponse getGoalsDashboard(String email);

    GoalResponse createGoal(String email, GoalRequest request);
    GoalResponse updateGoal(String email, String goalId, GoalRequest request);
    void deleteGoal(String email, String goalId);

    MilestoneResponse createMilestone(String email, MilestoneRequest request);
    MilestoneResponse toggleMilestone(String email, String milestoneId);
    void deleteMilestone(String email, String milestoneId);

    SkillResponse createSkill(String email, SkillRequest request);
    SkillResponse updateSkill(String email, String skillId, SkillRequest request);
    void deleteSkill(String email, String skillId);
}
