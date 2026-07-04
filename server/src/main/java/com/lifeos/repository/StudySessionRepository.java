package com.lifeos.repository;

import com.lifeos.document.StudySession;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;

@Repository
public interface StudySessionRepository extends MongoRepository<StudySession, String> {
    List<StudySession> findByUserId(String userId);
    List<StudySession> findByUserIdAndLoggedAtBetween(String userId, Instant start, Instant end);
}
