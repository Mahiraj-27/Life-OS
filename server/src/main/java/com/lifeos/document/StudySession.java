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
@Document(collection = "study_sessions")
public class StudySession {

    @Id
    private String id;

    @Indexed
    private String userId;

    @Indexed
    private String subjectId;

    private double minutes;

    @CreatedDate
    private Instant loggedAt;
}
