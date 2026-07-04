package com.lifeos.controller;

import com.lifeos.dto.MonitorTargetRequest;
import com.lifeos.dto.MonitorTargetResponse;
import com.lifeos.service.MonitorService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/monitor")
public class MonitorController {

    @Autowired
    private MonitorService monitorService;

    @GetMapping
    public ResponseEntity<List<MonitorTargetResponse>> getMonitorTargets(Principal principal) {
        List<MonitorTargetResponse> responses = monitorService.getMonitorTargets(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MonitorTargetResponse> updateMonitorTarget(
            @PathVariable("id") String targetId,
            @Valid @RequestBody MonitorTargetRequest request,
            Principal principal) {
        MonitorTargetResponse response = monitorService.updateMonitorTarget(principal.getName(), targetId, request);
        return ResponseEntity.ok(response);
    }
}
