package com.lifeos.controller;

import com.lifeos.dto.DashboardStatsResponse;
import com.lifeos.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<DashboardStatsResponse> getDashboardStats(Principal principal) {
        DashboardStatsResponse response = dashboardService.getDashboardStats(principal.getName());
        return ResponseEntity.ok(response);
    }
}
