package com.lifeos.service;

import com.lifeos.document.AIChat;
import com.lifeos.document.User;
import com.lifeos.dto.AIChatRequest;
import com.lifeos.dto.AIChatResponse;
import com.lifeos.dto.DashboardStatsResponse;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.AIChatMapper;
import com.lifeos.repository.AIChatRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AIServiceImpl implements AIService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AIChatRepository aiChatRepository;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private AIChatMapper aiChatMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public List<AIChatResponse> getAIChats(String email) {
        User user = getUserByEmail(email);
        return aiChatRepository.findByUserIdOrderByCreatedAtAsc(user.getId()).stream()
                .map(aiChatMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AIChatResponse sendAIMessage(String email, AIChatRequest request) {
        User user = getUserByEmail(email);

        AIChat userMsg = AIChat.builder()
                .userId(user.getId())
                .role("user")
                .text(request.getText())
                .build();
        aiChatRepository.save(userMsg);

        DashboardStatsResponse stats = dashboardService.getDashboardStats(email);
        
        String userText = request.getText().toLowerCase();
        String replyText;

        if (userText.contains("study") || userText.contains("pomodoro") || userText.contains("learn")) {
            replyText = "To boost your study productivity, Mahi:\n\n"
                    + "• Your study log is currently at **" + stats.getStudyHoursToday() + " hours** today (Target: " + stats.getStudyHoursTarget() + "h).\n"
                    + "• Focus on your lowest-progress skill tracker. Break long study blocks into 25-minute Pomodoro sessions and log them immediately to earn +25 XP.";
        } else if (userText.contains("money") || userText.contains("expense") || userText.contains("budget")) {
            replyText = "Here is your financial coaching snapshot, Mahi:\n\n"
                    + "• Monthly Spend: **₹" + stats.getMonthlySpend() + "** | Monthly Income: **₹" + stats.getMonthlyIncome() + "**.\n"
                    + "• Financial Health Index: **" + stats.getFinancePct() + "%**.\n"
                    + "• Recommendation: Keep your daily expense monitor within threshold limits. Log every mess/bus pass cost to maintain budget checks.";
        } else if (userText.contains("task") || userText.contains("todo") || userText.contains("kanban")) {
            replyText = "Let's organize your task board, Mahi:\n\n"
                    + "• Today's progress: **" + stats.getTasksCompleted() + " of " + stats.getTasksTotal() + "** completed.\n"
                    + "• Recommendation: Check off high-priority tasks first before noon when focus is optimal. Earn +10 XP for every task completed.";
        } else if (userText.contains("habit") || userText.contains("streak")) {
            replyText = "Consistency check, Mahi:\n\n"
                    + "• Top Habit Streak: **" + stats.getTopHabitStreak() + " days** 🔥.\n"
                    + "• Recommendation: Keep your streaks active. Toggling a habit today awards +15 XP. If you miss a day, try to recover it tomorrow to protect your level.";
        } else {
            replyText = "Hello " + user.getFullName().split(" ")[0] + "! 🌟\n\n"
                    + "Here is your coaching brief based on your current stats:\n"
                    + "• **Life Score**: " + stats.getLifeScore() + "/100 (" + (stats.getLifeScore() >= 80 ? "excellent work!" : "you are making solid progress.") + ")\n"
                    + "• **Tasks Completed**: " + stats.getTasksCompleted() + "/" + stats.getTasksTotal() + "\n"
                    + "• **Study Logs**: " + stats.getStudyHoursToday() + " hours\n"
                    + "• **Habit Streaks**: " + stats.getTopHabitStreak() + " days 🔥\n\n"
                    + "What area of focus (Study, Habits, Tasks, Expenses) would you like to plan next?";
        }

        AIChat aiMsg = AIChat.builder()
                .userId(user.getId())
                .role("ai")
                .text(replyText)
                .build();
        AIChat savedAiMsg = aiChatRepository.save(aiMsg);

        return aiChatMapper.toResponse(savedAiMsg);
    }

    @Override
    public void clearAIChats(String email) {
        User user = getUserByEmail(email);
        aiChatRepository.deleteByUserId(user.getId());
    }
}
