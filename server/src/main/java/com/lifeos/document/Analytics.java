package com.lifeos.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "analytics")
public class Analytics {

    @Id
    private String id;

    @Indexed
    private String userId;

    private int lifeScore;

    private int tasksCompleted;

    private double studyHours;

    private double totalExpense;

    @Indexed
    private String snapshotDate; // YYYY-MM-DD

    @CreatedDate
    private Instant createdAt;
}
