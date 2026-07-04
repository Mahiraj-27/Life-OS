package com.lifeos.mapper;

import com.lifeos.document.Notification;
import com.lifeos.dto.NotificationResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface NotificationMapper {
    NotificationResponse toResponse(Notification notification);
}
