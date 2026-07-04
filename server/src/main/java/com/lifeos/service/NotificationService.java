package com.lifeos.service;

import com.lifeos.dto.NotificationResponse;

import java.util.List;

public interface NotificationService {
    List<NotificationResponse> getNotifications(String email);
    NotificationResponse markAsRead(String email, String notificationId);
    void deleteNotification(String email, String notificationId);
    void clearAllNotifications(String email);
}
