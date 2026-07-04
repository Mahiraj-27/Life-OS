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
public class NoteResponse {
    private String id;
    private String userId;
    private String title;
    private String content;
    private String tag;
    private String colorKey;
    private Instant createdAt;
    private Instant updatedAt;
}
