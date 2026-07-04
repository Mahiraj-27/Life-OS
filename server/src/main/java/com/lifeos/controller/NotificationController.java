package com.lifeos.controller;

import com.lifeos.dto.MessageResponse;
import com.lifeos.dto.NotificationResponse;
import com.lifeos.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public ResponseEntity<List<NotificationResponse>> getNotifications(Principal principal) {
        List<NotificationResponse> responses = notificationService.getNotifications(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<NotificationResponse> markAsRead(@PathVariable("id") String notificationId, Principal principal) {
        NotificationResponse response = notificationService.markAsRead(principal.getName(), notificationId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteNotification(@PathVariable("id") String notificationId, Principal principal) {
        notificationService.deleteNotification(principal.getName(), notificationId);
        return ResponseEntity.ok(new MessageResponse("Notification deleted successfully"));
    }

    @DeleteMapping
    public ResponseEntity<MessageResponse> clearAllNotifications(Principal principal) {
        notificationService.clearAllNotifications(principal.getName());
        return ResponseEntity.ok(new MessageResponse("All notifications cleared successfully"));
    }
}
