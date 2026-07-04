package com.lifeos.controller;

import com.lifeos.dto.*;
import com.lifeos.service.GoalService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/goals")
public class GoalController {

    @Autowired
    private GoalService goalService;

    @GetMapping
    public ResponseEntity<GoalsDashboardResponse> getGoalsDashboard(Principal principal) {
        GoalsDashboardResponse response = goalService.getGoalsDashboard(principal.getName());
        return ResponseEntity.ok(response);
    }

    // ─── GOAL ENDPOINTS ──────────────────────────────────────────────────
    @PostMapping
    public ResponseEntity<GoalResponse> createGoal(@Valid @RequestBody GoalRequest request, Principal principal) {
        GoalResponse response = goalService.createGoal(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<GoalResponse> updateGoal(
            @PathVariable("id") String goalId,
            @Valid @RequestBody GoalRequest request,
            Principal principal) {
        GoalResponse response = goalService.updateGoal(principal.getName(), goalId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteGoal(@PathVariable("id") String goalId, Principal principal) {
        goalService.deleteGoal(principal.getName(), goalId);
        return ResponseEntity.ok(new MessageResponse("Goal deleted successfully"));
    }

    // ─── MILESTONE ENDPOINTS ─────────────────────────────────────────────
    @PostMapping("/milestones")
    public ResponseEntity<MilestoneResponse> createMilestone(@Valid @RequestBody MilestoneRequest request, Principal principal) {
        MilestoneResponse response = goalService.createMilestone(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/milestones/{id}/toggle")
    public ResponseEntity<MilestoneResponse> toggleMilestone(@PathVariable("id") String milestoneId, Principal principal) {
        MilestoneResponse response = goalService.toggleMilestone(principal.getName(), milestoneId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/milestones/{id}")
    public ResponseEntity<MessageResponse> deleteMilestone(@PathVariable("id") String milestoneId, Principal principal) {
        goalService.deleteMilestone(principal.getName(), milestoneId);
        return ResponseEntity.ok(new MessageResponse("Milestone deleted successfully"));
    }

    // ─── SKILL ENDPOINTS ─────────────────────────────────────────────────
    @PostMapping("/skills")
    public ResponseEntity<SkillResponse> createSkill(@Valid @RequestBody SkillRequest request, Principal principal) {
        SkillResponse response = goalService.createSkill(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/skills/{id}")
    public ResponseEntity<SkillResponse> updateSkill(
            @PathVariable("id") String skillId,
            @Valid @RequestBody SkillRequest request,
            Principal principal) {
        SkillResponse response = goalService.updateSkill(principal.getName(), skillId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/skills/{id}")
    public ResponseEntity<MessageResponse> deleteSkill(@PathVariable("id") String skillId, Principal principal) {
        goalService.deleteSkill(principal.getName(), skillId);
        return ResponseEntity.ok(new MessageResponse("Skill deleted successfully"));
    }
}
