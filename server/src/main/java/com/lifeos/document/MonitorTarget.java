package com.lifeos.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "monitor_targets")
public class MonitorTarget {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String label; // Study Hours, Coding Hours, Reading, Walking, Daily Expenses, Screen Time

    private double target;

    private double done;

    private String unit;

    private String colorKey;

    private String fixedColor;

    private String icon;

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}
