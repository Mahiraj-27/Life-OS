package com.lifeos.dto;

import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class MonitorTargetRequest {

    @Min(0)
    private double target;

    @Min(0)
    private double done;
}
