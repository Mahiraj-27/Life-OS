package com.lifeos.controller;

import com.lifeos.dto.AIChatRequest;
import com.lifeos.dto.AIChatResponse;
import com.lifeos.dto.MessageResponse;
import com.lifeos.service.AIService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/ai")
public class AIController {

    @Autowired
    private AIService aiService;

    @GetMapping
    public ResponseEntity<List<AIChatResponse>> getChats(Principal principal) {
        List<AIChatResponse> responses = aiService.getAIChats(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @PostMapping("/chat")
    public ResponseEntity<AIChatResponse> chat(@Valid @RequestBody AIChatRequest request, Principal principal) {
        AIChatResponse response = aiService.sendAIMessage(principal.getName(), request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping
    public ResponseEntity<MessageResponse> clearChats(Principal principal) {
        aiService.clearAIChats(principal.getName());
        return ResponseEntity.ok(new MessageResponse("Chat history cleared successfully"));
    }
}
