package com.lifeos.mapper;

import com.lifeos.document.Skill;
import com.lifeos.dto.SkillRequest;
import com.lifeos.dto.SkillResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface SkillMapper {
    SkillResponse toResponse(Skill skill);
    Skill toDocument(SkillRequest request);
    void updateDocumentFromRequest(SkillRequest request, @MappingTarget Skill skill);
}
