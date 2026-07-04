package com.lifeos.mapper;

import com.lifeos.document.Milestone;
import com.lifeos.dto.MilestoneRequest;
import com.lifeos.dto.MilestoneResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface MilestoneMapper {
    MilestoneResponse toResponse(Milestone milestone);
    Milestone toDocument(MilestoneRequest request);
    void updateDocumentFromRequest(MilestoneRequest request, @MappingTarget Milestone milestone);
}
