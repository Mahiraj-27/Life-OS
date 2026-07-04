package com.lifeos.mapper;

import com.lifeos.document.Subject;
import com.lifeos.dto.SubjectRequest;
import com.lifeos.dto.SubjectResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface SubjectMapper {
    SubjectResponse toResponse(Subject subject);
    Subject toDocument(SubjectRequest request);
    void updateDocumentFromRequest(SubjectRequest request, @MappingTarget Subject subject);
}
