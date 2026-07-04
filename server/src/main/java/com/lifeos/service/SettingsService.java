package com.lifeos.service;

import com.lifeos.dto.SettingsRequest;
import com.lifeos.dto.SettingsResponse;

public interface SettingsService {
    SettingsResponse getSettings(String email);
    SettingsResponse updateSettings(String email, SettingsRequest request);
}
