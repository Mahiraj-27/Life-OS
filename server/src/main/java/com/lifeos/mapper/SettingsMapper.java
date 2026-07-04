package com.lifeos.mapper;

import com.lifeos.document.Settings;
import com.lifeos.dto.SettingsRequest;
import com.lifeos.dto.SettingsResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface SettingsMapper {
    SettingsResponse toResponse(Settings settings);
    Settings toDocument(SettingsRequest request);
    void updateDocumentFromRequest(SettingsRequest request, @MappingTarget Settings settings);
}
