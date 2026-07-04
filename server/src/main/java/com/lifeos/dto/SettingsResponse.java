package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SettingsResponse {
    private String id;
    private String userId;
    private boolean isDark;
    private String language;
    private boolean emailNotifications;
    private boolean systemNotifications;
}
