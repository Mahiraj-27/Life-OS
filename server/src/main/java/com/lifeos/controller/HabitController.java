package com.lifeos.controller;

import com.lifeos.dto.HabitRequest;
import com.lifeos.dto.HabitResponse;
import com.lifeos.dto.MessageResponse;
import com.lifeos.service.HabitService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/habits")
public class HabitController {

    @Autowired
    private HabitService habitService;

    @GetMapping
    public ResponseEntity<List<HabitResponse>> getHabits(Principal principal) {
        List<HabitResponse> responses = habitService.getHabits(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @PostMapping
    public ResponseEntity<HabitResponse> createHabit(@Valid @RequestBody HabitRequest request, Principal principal) {
        HabitResponse response = habitService.createHabit(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/{id}/toggle")
    public ResponseEntity<HabitResponse> toggleHabit(@PathVariable("id") String habitId, Principal principal) {
        HabitResponse response = habitService.toggleHabit(principal.getName(), habitId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteHabit(@PathVariable("id") String habitId, Principal principal) {
        habitService.deleteHabit(principal.getName(), habitId);
        return ResponseEntity.ok(new MessageResponse("Habit deleted successfully"));
    }
}
