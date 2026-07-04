package com.lifeos.service;

import com.lifeos.document.Note;
import com.lifeos.document.User;
import com.lifeos.dto.NoteRequest;
import com.lifeos.dto.NoteResponse;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.NoteMapper;
import com.lifeos.repository.NoteRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NoteServiceImpl implements NoteService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NoteRepository noteRepository;

    @Autowired
    private NoteMapper noteMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    @Override
    public List<NoteResponse> getNotes(String email) {
        User user = getUserByEmail(email);
        return noteRepository.findByUserId(user.getId()).stream()
                .map(noteMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public NoteResponse createNote(String email, NoteRequest request) {
        User user = getUserByEmail(email);
        Note note = noteMapper.toDocument(request);
        note.setUserId(user.getId());
        
        Note savedNote = noteRepository.save(note);
        return noteMapper.toResponse(savedNote);
    }

    @Override
    public NoteResponse updateNote(String email, String noteId, NoteRequest request) {
        User user = getUserByEmail(email);
        Note note = noteRepository.findByIdAndUserId(noteId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Note not found with ID: " + noteId));

        noteMapper.updateDocumentFromRequest(request, note);
        Note updatedNote = noteRepository.save(note);
        return noteMapper.toResponse(updatedNote);
    }

    @Override
    public void deleteNote(String email, String noteId) {
        User user = getUserByEmail(email);
        Note note = noteRepository.findByIdAndUserId(noteId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Note not found with ID: " + noteId));

        noteRepository.delete(note);
    }
}
