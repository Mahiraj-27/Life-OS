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
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "habits")
public class Habit {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String name;

    private String colorKey;

    private String fixedColor;

    @Builder.Default
    private int currentStreak = 0;

    @Builder.Default
    private int bestStreak = 0;

    @Builder.Default
    private List<String> history = new ArrayList<>(); // Array of completion dates (YYYY-MM-DD)

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}
