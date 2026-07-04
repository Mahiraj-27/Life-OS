package com.lifeos.repository;

import com.lifeos.document.AIChat;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AIChatRepository extends MongoRepository<AIChat, String> {
    List<AIChat> findByUserIdOrderByCreatedAtAsc(String userId);
    void deleteByUserId(String userId);
}
