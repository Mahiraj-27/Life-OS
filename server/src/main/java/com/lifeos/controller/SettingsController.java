package com.lifeos.controller;

import com.lifeos.dto.SettingsRequest;
import com.lifeos.dto.SettingsResponse;
import com.lifeos.service.SettingsService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/settings")
public class SettingsController {

    @Autowired
    private SettingsService settingsService;

    @GetMapping
    public ResponseEntity<SettingsResponse> getSettings(Principal principal) {
        SettingsResponse response = settingsService.getSettings(principal.getName());
        return ResponseEntity.ok(response);
    }

    @PutMapping
    public ResponseEntity<SettingsResponse> updateSettings(@Valid @RequestBody SettingsRequest request, Principal principal) {
        SettingsResponse response = settingsService.updateSettings(principal.getName(), request);
        return ResponseEntity.ok(response);
    }
}
