package com.userenity.repository;

import com.userenity.model.EmotionEntry;
import com.userenity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EmotionEntryRepository extends JpaRepository<EmotionEntry, Long> {
    List<EmotionEntry> findByPatientOrderByCreatedAtDesc(User patient);
    List<EmotionEntry> findByPatientAndCreatedAtBetween(User patient, LocalDateTime start, LocalDateTime end);
    
    @Query("SELECT e FROM EmotionEntry e WHERE e.patient = :patient ORDER BY e.createdAt DESC LIMIT 3")
    List<EmotionEntry> findLast3EntriesByPatient(User patient);
}
