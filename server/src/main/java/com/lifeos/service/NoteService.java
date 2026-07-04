package com.lifeos.service;

import com.lifeos.dto.NoteRequest;
import com.lifeos.dto.NoteResponse;

import java.util.List;

public interface NoteService {
    List<NoteResponse> getNotes(String email);
    NoteResponse createNote(String email, NoteRequest request);
    NoteResponse updateNote(String email, String noteId, NoteRequest request);
    void deleteNote(String email, String noteId);
}
