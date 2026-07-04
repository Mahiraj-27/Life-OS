package com.lifeos.service;

import com.lifeos.document.Goal;
import com.lifeos.document.Milestone;
import com.lifeos.document.Skill;
import com.lifeos.document.User;
import com.lifeos.dto.*;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.GoalMapper;
import com.lifeos.mapper.MilestoneMapper;
import com.lifeos.mapper.SkillMapper;
import com.lifeos.repository.GoalRepository;
import com.lifeos.repository.MilestoneRepository;
import com.lifeos.repository.SkillRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GoalServiceImpl implements GoalService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private GoalRepository goalRepository;

    @Autowired
    private MilestoneRepository milestoneRepository;

    @Autowired
    private SkillRepository skillRepository;

    @Autowired
    private GoalMapper goalMapper;

    @Autowired
    private MilestoneMapper milestoneMapper;

    @Autowired
    private SkillMapper skillMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public GoalsDashboardResponse getGoalsDashboard(String email) {
        User user = getUserByEmail(email);
        List<Goal> goals = goalRepository.findByUserId(user.getId());
        List<Milestone> milestones = milestoneRepository.findByUserId(user.getId());
        List<Skill> skills = skillRepository.findByUserId(user.getId());

        int placementScore = 0;
        if (!goals.isEmpty()) {
            double totalProgress = goals.stream().mapToInt(Goal::getProgress).sum();
            placementScore = (int) Math.round(totalProgress / goals.size());
        }

        List<GoalResponse> goalResponses = goals.stream()
                .map(goalMapper::toResponse)
                .collect(Collectors.toList());

        List<MilestoneResponse> milestoneResponses = milestones.stream()
                .map(milestoneMapper::toResponse)
                .collect(Collectors.toList());

        List<SkillResponse> skillResponses = skills.stream()
                .map(skillMapper::toResponse)
                .collect(Collectors.toList());

        return GoalsDashboardResponse.builder()
                .placementScore(placementScore)
                .goals(goalResponses)
                .milestones(milestoneResponses)
                .skills(skillResponses)
                .build();
    }

    @Override
    public GoalResponse createGoal(String email, GoalRequest request) {
        User user = getUserByEmail(email);
        Goal goal = goalMapper.toDocument(request);
        goal.setUserId(user.getId());
        goal.setCompleted(goal.getProgress() >= 100);

        user.setXp(user.getXp() + 50);
        user.setLevel((user.getXp() / 500) + 1);
        userRepository.save(user);

        Goal savedGoal = goalRepository.save(goal);
        return goalMapper.toResponse(savedGoal);
    }

    @Override
    public GoalResponse updateGoal(String email, String goalId, GoalRequest request) {
        User user = getUserByEmail(email);
        Goal goal = goalRepository.findByIdAndUserId(goalId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found with ID: " + goalId));

        goalMapper.updateDocumentFromRequest(request, goal);
        goal.setCompleted(goal.getProgress() >= 100);

        Goal updatedGoal = goalRepository.save(goal);
        return goalMapper.toResponse(updatedGoal);
    }

    @Override
    public void deleteGoal(String email, String goalId) {
        User user = getUserByEmail(email);
        Goal goal = goalRepository.findByIdAndUserId(goalId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found with ID: " + goalId));

        goalRepository.delete(goal);
    }

    @Override
    public MilestoneResponse createMilestone(String email, MilestoneRequest request) {
        User user = getUserByEmail(email);
        Milestone milestone = milestoneMapper.toDocument(request);
        milestone.setUserId(user.getId());

        Milestone savedMilestone = milestoneRepository.save(milestone);
        return milestoneMapper.toResponse(savedMilestone);
    }

    @Override
    public MilestoneResponse toggleMilestone(String email, String milestoneId) {
        User user = getUserByEmail(email);
        Milestone milestone = milestoneRepository.findByIdAndUserId(milestoneId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with ID: " + milestoneId));

        boolean newDone = !milestone.isDone();
        milestone.setDone(newDone);

        if (newDone) {
            user.setXp(user.getXp() + 30);
        } else {
            user.setXp(Math.max(user.getXp() - 30, 0));
        }
        user.setLevel((user.getXp() / 500) + 1);
        userRepository.save(user);

        Milestone updatedMilestone = milestoneRepository.save(milestone);
        return milestoneMapper.toResponse(updatedMilestone);
    }

    @Override
    public void deleteMilestone(String email, String milestoneId) {
        User user = getUserByEmail(email);
        Milestone milestone = milestoneRepository.findByIdAndUserId(milestoneId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with ID: " + milestoneId));

        milestoneRepository.delete(milestone);
    }

    @Override
    public SkillResponse createSkill(String email, SkillRequest request) {
        User user = getUserByEmail(email);
        Skill skill = skillMapper.toDocument(request);
        skill.setUserId(user.getId());

        Skill savedSkill = skillRepository.save(skill);
        return skillMapper.toResponse(savedSkill);
    }

    @Override
    public SkillResponse updateSkill(String email, String skillId, SkillRequest request) {
        User user = getUserByEmail(email);
        Skill skill = skillRepository.findByIdAndUserId(skillId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with ID: " + skillId));

        skillMapper.updateDocumentFromRequest(request, skill);
        Skill updatedSkill = skillRepository.save(skill);
        return skillMapper.toResponse(updatedSkill);
    }

    @Override
    public void deleteSkill(String email, String skillId) {
        User user = getUserByEmail(email);
        Skill skill = skillRepository.findByIdAndUserId(skillId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with ID: " + skillId));

        skillRepository.delete(skill);
    }
}
