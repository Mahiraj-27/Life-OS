package com.lifeos.mapper;

import com.lifeos.document.Note;
import com.lifeos.dto.NoteRequest;
import com.lifeos.dto.NoteResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface NoteMapper {
    NoteResponse toResponse(Note note);
    Note toDocument(NoteRequest request);
    void updateDocumentFromRequest(NoteRequest request, @MappingTarget Note note);
}
