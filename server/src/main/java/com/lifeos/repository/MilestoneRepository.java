package com.lifeos.repository;

import com.lifeos.document.Milestone;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MilestoneRepository extends MongoRepository<Milestone, String> {
    List<Milestone> findByUserId(String userId);
    List<Milestone> findByGoalId(String goalId);
    Optional<Milestone> findByIdAndUserId(String id, String userId);
}
