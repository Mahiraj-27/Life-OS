package com.lifeos.controller;

import com.lifeos.dto.MessageResponse;
import com.lifeos.dto.TaskRequest;
import com.lifeos.dto.TaskResponse;
import com.lifeos.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getTasks(Principal principal) {
        List<TaskResponse> responses = taskService.getTasks(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/date/{dueDate}")
    public ResponseEntity<List<TaskResponse>> getTasksByDueDate(@PathVariable("dueDate") String dueDate, Principal principal) {
        List<TaskResponse> responses = taskService.getTasksByDueDate(principal.getName(), dueDate);
        return ResponseEntity.ok(responses);
    }

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(@Valid @RequestBody TaskRequest request, Principal principal) {
        TaskResponse response = taskService.createTask(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(
            @PathVariable("id") String taskId,
            @Valid @RequestBody TaskRequest request,
            Principal principal) {
        TaskResponse response = taskService.updateTask(principal.getName(), taskId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteTask(@PathVariable("id") String taskId, Principal principal) {
        taskService.deleteTask(principal.getName(), taskId);
        return ResponseEntity.ok(new MessageResponse("Task deleted successfully"));
    }
}
