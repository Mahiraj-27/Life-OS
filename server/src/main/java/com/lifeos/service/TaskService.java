package com.lifeos.service;

import com.lifeos.dto.TaskRequest;
import com.lifeos.dto.TaskResponse;

import java.util.List;

public interface TaskService {
    List<TaskResponse> getTasks(String email);
    List<TaskResponse> getTasksByDueDate(String email, String dueDate);
    TaskResponse createTask(String email, TaskRequest request);
    TaskResponse updateTask(String email, String taskId, TaskRequest request);
    void deleteTask(String email, String taskId);
}
