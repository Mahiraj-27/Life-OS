package com.lifeos.repository;

import com.lifeos.document.MonitorTarget;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MonitorTargetRepository extends MongoRepository<MonitorTarget, String> {
    List<MonitorTarget> findByUserId(String userId);
    Optional<MonitorTarget> findByIdAndUserId(String id, String userId);
}
