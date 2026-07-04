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
@Document(collection = "goals")
public class Goal {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String title;

    private String category; // DSA, Projects, Aptitude, etc.

    @Builder.Default
    private int progress = 0; // 0 - 100

    private String colorKey;

    private String fixedColor;

    private String icon;

    private boolean completed;

    private String targetDate;

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}
