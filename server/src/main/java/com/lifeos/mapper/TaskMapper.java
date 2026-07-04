package com.lifeos.mapper;

import com.lifeos.document.Task;
import com.lifeos.dto.TaskRequest;
import com.lifeos.dto.TaskResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface TaskMapper {
    TaskResponse toResponse(Task task);
    Task toDocument(TaskRequest request);
    void updateDocumentFromRequest(TaskRequest request, @MappingTarget Task task);
}
