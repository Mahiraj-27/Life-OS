package com.lifeos.service;

import com.lifeos.dto.AIChatRequest;
import com.lifeos.dto.AIChatResponse;

import java.util.List;

public interface AIService {
    List<AIChatResponse> getAIChats(String email);
    AIChatResponse sendAIMessage(String email, AIChatRequest request);
    void clearAIChats(String email);
}
