package com.lifeos.mapper;

import com.lifeos.document.StudySession;
import com.lifeos.dto.StudySessionRequest;
import com.lifeos.dto.StudySessionResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface StudySessionMapper {
    StudySessionResponse toResponse(StudySession session);
    StudySession toDocument(StudySessionRequest request);
}
