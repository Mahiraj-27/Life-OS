package com.lifeos.service;

import com.lifeos.document.Settings;
import com.lifeos.document.User;
import com.lifeos.dto.SettingsRequest;
import com.lifeos.dto.SettingsResponse;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.SettingsMapper;
import com.lifeos.repository.SettingsRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SettingsServiceImpl implements SettingsService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SettingsRepository settingsRepository;

    @Autowired
    private SettingsMapper settingsMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public SettingsResponse getSettings(String email) {
        User user = getUserByEmail(email);
        Settings settings = settingsRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Settings def = Settings.builder()
                            .userId(user.getId())
                            .isDark(true)
                            .language("en")
                            .emailNotifications(true)
                            .systemNotifications(true)
                            .build();
                    return settingsRepository.save(def);
                });
        return settingsMapper.toResponse(settings);
    }

    @Override
    public SettingsResponse updateSettings(String email, SettingsRequest request) {
        User user = getUserByEmail(email);
        Settings settings = settingsRepository.findByUserId(user.getId())
                .orElseGet(() -> Settings.builder().userId(user.getId()).build());

        settingsMapper.updateDocumentFromRequest(request, settings);
        Settings saved = settingsRepository.save(settings);
        return settingsMapper.toResponse(saved);
    }
}
