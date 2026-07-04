package com.lifeos.repository;

import com.lifeos.document.Skill;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SkillRepository extends MongoRepository<Skill, String> {
    List<Skill> findByUserId(String userId);
    Optional<Skill> findByIdAndUserId(String id, String userId);
}
