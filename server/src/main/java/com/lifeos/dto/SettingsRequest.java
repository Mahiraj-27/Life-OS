package com.lifeos.dto;

import lombok.Data;

@Data
public class SettingsRequest {
    private boolean isDark;
    private String language;
    private boolean emailNotifications;
    private boolean systemNotifications;
}
