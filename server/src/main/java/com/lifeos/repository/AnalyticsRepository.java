package com.lifeos.repository;

import com.lifeos.document.Analytics;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AnalyticsRepository extends MongoRepository<Analytics, String> {
    List<Analytics> findByUserId(String userId);
    Optional<Analytics> findByUserIdAndSnapshotDate(String userId, String snapshotDate);
}
