package com.lifeos.service;

import com.lifeos.document.Task;
import com.lifeos.document.User;
import com.lifeos.dto.TaskRequest;
import com.lifeos.dto.TaskResponse;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.TaskMapper;
import com.lifeos.repository.TaskRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskServiceImpl implements TaskService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private TaskMapper taskMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public List<TaskResponse> getTasks(String email) {
        User user = getUserByEmail(email);
        return taskRepository.findByUserId(user.getId()).stream()
                .map(taskMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<TaskResponse> getTasksByDueDate(String email, String dueDate) {
        User user = getUserByEmail(email);
        return taskRepository.findByUserIdAndDueDate(user.getId(), dueDate).stream()
                .map(taskMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public TaskResponse createTask(String email, TaskRequest request) {
        User user = getUserByEmail(email);
        Task task = taskMapper.toDocument(request);
        task.setUserId(user.getId());
        Task savedTask = taskRepository.save(task);
        return taskMapper.toResponse(savedTask);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public TaskResponse updateTask(String email, String taskId, TaskRequest request) {
        User user = getUserByEmail(email);
        Task task = taskRepository.findByIdAndUserId(taskId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with ID: " + taskId));

        taskMapper.updateDocumentFromRequest(request, task);
        Task updatedTask = taskRepository.save(task);
        return taskMapper.toResponse(updatedTask);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public void deleteTask(String email, String taskId) {
        User user = getUserByEmail(email);
        Task task = taskRepository.findByIdAndUserId(taskId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with ID: " + taskId));

        taskRepository.delete(task);
    }
}
