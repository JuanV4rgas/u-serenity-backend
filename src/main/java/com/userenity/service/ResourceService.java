package com.userenity.service;

import com.userenity.model.Resource;
import com.userenity.model.ResourceType;
import com.userenity.repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ResourceService {
    
    private final ResourceRepository resourceRepository;
    
    public List<Resource> getAllActiveResources() {
        return resourceRepository.findByIsActiveTrue();
    }
    
    public List<Resource> getResourcesByType(ResourceType type) {
        return resourceRepository.findByTypeAndIsActiveTrue(type);
    }
}
