package com.userenity.repository;

import com.userenity.model.Resource;
import com.userenity.model.ResourceType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ResourceRepository extends JpaRepository<Resource, Long> {
    List<Resource> findByIsActiveTrue();
    List<Resource> findByTypeAndIsActiveTrue(ResourceType type);
}
