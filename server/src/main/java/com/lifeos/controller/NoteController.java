package com.lifeos.controller;

import com.lifeos.dto.MessageResponse;
import com.lifeos.dto.NoteRequest;
import com.lifeos.dto.NoteResponse;
import com.lifeos.service.NoteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/notes")
public class NoteController {

    @Autowired
    private NoteService noteService;

    @GetMapping
    public ResponseEntity<List<NoteResponse>> getNotes(Principal principal) {
        List<NoteResponse> responses = noteService.getNotes(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @PostMapping
    public ResponseEntity<NoteResponse> createNote(@Valid @RequestBody NoteRequest request, Principal principal) {
        NoteResponse response = noteService.createNote(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<NoteResponse> updateNote(
            @PathVariable("id") String noteId,
            @Valid @RequestBody NoteRequest request,
            Principal principal) {
        NoteResponse response = noteService.updateNote(principal.getName(), noteId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteNote(@PathVariable("id") String noteId, Principal principal) {
        noteService.deleteNote(principal.getName(), noteId);
        return ResponseEntity.ok(new MessageResponse("Note deleted successfully"));
    }
}
