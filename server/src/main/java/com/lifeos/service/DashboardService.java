package com.lifeos.service;

import com.lifeos.dto.DashboardStatsResponse;

public interface DashboardService {
    DashboardStatsResponse getDashboardStats(String email);
}
