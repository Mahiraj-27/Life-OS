package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MonitorTargetResponse {
    private String id;
    private String userId;
    private String label;
    private double target;
    private double done;
    private String unit;
    private String colorKey;
    private String fixedColor;
    private String icon;
    private String status;
}
