package com.lifeos.repository;

import com.lifeos.document.Goal;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GoalRepository extends MongoRepository<Goal, String> {
    List<Goal> findByUserId(String userId);
    Optional<Goal> findByIdAndUserId(String id, String userId);
}
