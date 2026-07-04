package com.lifeos.service;

import com.lifeos.dto.MonitorTargetRequest;
import com.lifeos.dto.MonitorTargetResponse;

import java.util.List;

public interface MonitorService {
    List<MonitorTargetResponse> getMonitorTargets(String email);
    MonitorTargetResponse updateMonitorTarget(String email, String targetId, MonitorTargetRequest request);
}
