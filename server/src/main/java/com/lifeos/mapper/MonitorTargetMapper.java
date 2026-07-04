package com.lifeos.mapper;

import com.lifeos.document.MonitorTarget;
import com.lifeos.dto.MonitorTargetRequest;
import com.lifeos.dto.MonitorTargetResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.Named;

@Mapper(componentModel = "spring")
public interface MonitorTargetMapper {

    @Mapping(target = "status", source = "monitorTarget", qualifiedByName = "mapStatus")
    MonitorTargetResponse toResponse(MonitorTarget monitorTarget);

    void updateDocumentFromRequest(MonitorTargetRequest request, @MappingTarget MonitorTarget monitorTarget);

    @Named("mapStatus")
    default String mapStatus(MonitorTarget monitorTarget) {
        if (monitorTarget.getTarget() <= 0) {
            return "on-track";
        }
        double pct = (monitorTarget.getDone() / monitorTarget.getTarget()) * 100.0;
        if (pct > 100.0) {
            return "exceeded";
        }
        if (pct < 50.0) {
            return "warning";
        }
        return "on-track";
    }
}
