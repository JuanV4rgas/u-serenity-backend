package com.userenity.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "phq9_surveys")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PHQ9Survey {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private User patient;

    // PHQ-9 Questions (0-3 scale each)
    @Column(nullable = false)
    private Integer q1LittleInterest;

    @Column(nullable = false)
    private Integer q2FeelingDown;

    @Column(nullable = false)
    private Integer q3SleepProblems;

    @Column(nullable = false)
    private Integer q4FeelingTired;

    @Column(nullable = false)
    private Integer q5AppetiteProblems;

    @Column(nullable = false)
    private Integer q6FeelingBad;

    @Column(nullable = false)
    private Integer q7Concentration;

    @Column(nullable = false)
    private Integer q8MovingSpeaking;

    @Column(nullable = false)
    private Integer q9SelfHarm;

    @Column(nullable = false)
    private Integer totalScore;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private DepressionSeverity severity;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
