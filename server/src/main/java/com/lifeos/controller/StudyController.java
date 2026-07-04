package com.lifeos.controller;

import com.lifeos.dto.*;
import com.lifeos.service.StudyService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/study")
public class StudyController {

    @Autowired
    private StudyService studyService;

    @GetMapping
    public ResponseEntity<StudyDashboardResponse> getStudyDashboard(Principal principal) {
        StudyDashboardResponse response = studyService.getStudyDashboard(principal.getName());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/subjects")
    public ResponseEntity<SubjectResponse> createSubject(@Valid @RequestBody SubjectRequest request, Principal principal) {
        SubjectResponse response = studyService.createSubject(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/subjects/{id}")
    public ResponseEntity<SubjectResponse> updateSubject(
            @PathVariable("id") String subjectId,
            @Valid @RequestBody SubjectRequest request,
            Principal principal) {
        SubjectResponse response = studyService.updateSubject(principal.getName(), subjectId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/subjects/{id}")
    public ResponseEntity<MessageResponse> deleteSubject(@PathVariable("id") String subjectId, Principal principal) {
        studyService.deleteSubject(principal.getName(), subjectId);
        return ResponseEntity.ok(new MessageResponse("Subject deleted successfully"));
    }

    @PostMapping("/sessions")
    public ResponseEntity<StudySessionResponse> logSession(@Valid @RequestBody StudySessionRequest request, Principal principal) {
        StudySessionResponse response = studyService.logSession(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}
