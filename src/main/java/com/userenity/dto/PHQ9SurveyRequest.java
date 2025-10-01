package com.userenity.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PHQ9SurveyRequest {
    @NotNull @Min(0) @Max(3)
    private Integer q1LittleInterest;

    @NotNull @Min(0) @Max(3)
    private Integer q2FeelingDown;

    @NotNull @Min(0) @Max(3)
    private Integer q3SleepProblems;

    @NotNull @Min(0) @Max(3)
    private Integer q4FeelingTired;

    @NotNull @Min(0) @Max(3)
    private Integer q5AppetiteProblems;

    @NotNull @Min(0) @Max(3)
    private Integer q6FeelingBad;

    @NotNull @Min(0) @Max(3)
    private Integer q7Concentration;

    @NotNull @Min(0) @Max(3)
    private Integer q8MovingSpeaking;

    @NotNull @Min(0) @Max(3)
    private Integer q9SelfHarm;
}
