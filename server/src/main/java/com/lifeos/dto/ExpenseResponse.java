package com.lifeos.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExpenseResponse {
    private String id;
    private String userId;
    private String title;
    private double amount;
    private String category;
    private String type;
    private String date;
    private String note;
    private Instant createdAt;
    private Instant updatedAt;
}
