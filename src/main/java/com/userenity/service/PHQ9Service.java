package com.userenity.service;

import com.userenity.dto.PHQ9SurveyRequest;
import com.userenity.model.*;
import com.userenity.repository.AlertRepository;
import com.userenity.repository.PHQ9SurveyRepository;
import com.userenity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PHQ9Service {
    
    private final PHQ9SurveyRepository phq9Repository;
    private final UserRepository userRepository;
    private final AlertRepository alertRepository;
    
    @Transactional
    public PHQ9Survey createSurvey(Long patientId, PHQ9SurveyRequest request) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        PHQ9Survey survey = new PHQ9Survey();
        survey.setPatient(patient);
        survey.setQ1LittleInterest(request.getQ1LittleInterest());
        survey.setQ2FeelingDown(request.getQ2FeelingDown());
        survey.setQ3SleepProblems(request.getQ3SleepProblems());
        survey.setQ4FeelingTired(request.getQ4FeelingTired());
        survey.setQ5AppetiteProblems(request.getQ5AppetiteProblems());
        survey.setQ6FeelingBad(request.getQ6FeelingBad());
        survey.setQ7Concentration(request.getQ7Concentration());
        survey.setQ8MovingSpeaking(request.getQ8MovingSpeaking());
        survey.setQ9SelfHarm(request.getQ9SelfHarm());
        
        // Calculate total score
        int total = request.getQ1LittleInterest() + request.getQ2FeelingDown() +
                    request.getQ3SleepProblems() + request.getQ4FeelingTired() +
                    request.getQ5AppetiteProblems() + request.getQ6FeelingBad() +
                    request.getQ7Concentration() + request.getQ8MovingSpeaking() +
                    request.getQ9SelfHarm();
        
        survey.setTotalScore(total);
        survey.setSeverity(calculateSeverity(total));
        
        survey = phq9Repository.save(survey);
        
        // Create alert for high scores
        if (total >= 15) {
            Alert alert = new Alert();
            alert.setPatient(patient);
            alert.setType(AlertType.HIGH_PHQ9_SCORE);
            alert.setMessage("Patient scored " + total + " on PHQ-9 survey (" + survey.getSeverity() + ")");
            alert.setIsResolved(false);
            alertRepository.save(alert);
        }
        
        return survey;
    }
    
    private DepressionSeverity calculateSeverity(int score) {
        if (score <= 4) return DepressionSeverity.NONE;
        if (score <= 9) return DepressionSeverity.MILD;
        if (score <= 14) return DepressionSeverity.MODERATE;
        if (score <= 19) return DepressionSeverity.MODERATELY_SEVERE;
        return DepressionSeverity.SEVERE;
    }
    
    public List<PHQ9Survey> getPatientSurveys(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return phq9Repository.findByPatientOrderByCreatedAtDesc(patient);
    }
    
    public PHQ9Survey getLatestSurvey(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return phq9Repository.findFirstByPatientOrderByCreatedAtDesc(patient)
                .orElse(null);
    }
}
