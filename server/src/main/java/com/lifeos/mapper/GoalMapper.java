package com.lifeos.mapper;

import com.lifeos.document.Goal;
import com.lifeos.dto.GoalRequest;
import com.lifeos.dto.GoalResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface GoalMapper {
    GoalResponse toResponse(Goal goal);
    Goal toDocument(GoalRequest request);
    void updateDocumentFromRequest(GoalRequest request, @MappingTarget Goal goal);
}
