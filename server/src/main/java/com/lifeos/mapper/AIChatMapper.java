package com.lifeos.mapper;

import com.lifeos.document.AIChat;
import com.lifeos.dto.AIChatResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AIChatMapper {
    AIChatResponse toResponse(AIChat chat);
}
