package com.userenity.repository;

import com.userenity.model.PHQ9Survey;
import com.userenity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PHQ9SurveyRepository extends JpaRepository<PHQ9Survey, Long> {
    List<PHQ9Survey> findByPatientOrderByCreatedAtDesc(User patient);
    Optional<PHQ9Survey> findFirstByPatientOrderByCreatedAtDesc(User patient);
}
