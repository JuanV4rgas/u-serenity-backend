package com.userenity.service;

import com.userenity.dto.EmotionEntryRequest;
import com.userenity.model.Alert;
import com.userenity.model.AlertType;
import com.userenity.model.EmotionEntry;
import com.userenity.model.User;
import com.userenity.repository.AlertRepository;
import com.userenity.repository.EmotionEntryRepository;
import com.userenity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmotionService {
    
    private final EmotionEntryRepository emotionEntryRepository;
    private final UserRepository userRepository;
    private final AlertRepository alertRepository;
    
    @Transactional
    public EmotionEntry createEntry(Long patientId, EmotionEntryRequest request) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        EmotionEntry entry = new EmotionEntry();
        entry.setPatient(patient);
        entry.setEmoji(request.getEmoji());
        entry.setIntensity(request.getIntensity());
        entry.setNote(request.getNote());
        
        entry = emotionEntryRepository.save(entry);
        
        // Check for consecutive negative emotions
        checkForNegativePattern(patient);
        
        return entry;
    }
    
    private void checkForNegativePattern(User patient) {
        List<EmotionEntry> lastEntries = emotionEntryRepository.findLast3EntriesByPatient(patient);
        
        if (lastEntries.size() >= 3) {
            boolean allNegative = lastEntries.stream()
                    .allMatch(entry -> entry.getIntensity() <= 3);
            
            if (allNegative) {
                Alert alert = new Alert();
                alert.setPatient(patient);
                alert.setType(AlertType.CONSECUTIVE_NEGATIVE_EMOTIONS);
                alert.setMessage("Patient has registered 3 consecutive low emotional states (intensity ≤ 3)");
                alert.setIsResolved(false);
                alertRepository.save(alert);
            }
        }
    }
    
    public List<EmotionEntry> getPatientEntries(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return emotionEntryRepository.findByPatientOrderByCreatedAtDesc(patient);
    }
    
    public List<EmotionEntry> getPatientEntriesInRange(Long patientId, LocalDateTime start, LocalDateTime end) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return emotionEntryRepository.findByPatientAndCreatedAtBetween(patient, start, end);
    }
}
