package com.lifeos.service;

import com.lifeos.dto.*;

public interface StudyService {
    StudyDashboardResponse getStudyDashboard(String email);
    SubjectResponse createSubject(String email, SubjectRequest request);
    SubjectResponse updateSubject(String email, String subjectId, SubjectRequest request);
    void deleteSubject(String email, String subjectId);
    StudySessionResponse logSession(String email, StudySessionRequest request);
}
