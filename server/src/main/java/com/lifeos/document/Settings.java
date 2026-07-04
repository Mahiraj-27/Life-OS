package com.lifeos.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "settings")
public class Settings {

    @Id
    private String id;

    @Indexed(unique = true)
    private String userId;

    @Builder.Default
    private boolean isDark = true;

    @Builder.Default
    private String language = "en";

    @Builder.Default
    private boolean emailNotifications = true;

    @Builder.Default
    private boolean systemNotifications = true;

    @LastModifiedDate
    private Instant updatedAt;
}
