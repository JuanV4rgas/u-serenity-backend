export interface PHQ9Survey {
  id: number
  q1LittleInterest: number
  q2FeelingDown: number
  q3SleepProblems: number
  q4FeelingTired: number
  q5AppetiteProblems: number
  q6FeelingBad: number
  q7Concentration: number
  q8MovingSpeaking: number
  q9SelfHarm: number
  totalScore: number
  severity: DepressionSeverity
  createdAt: string
}

export enum DepressionSeverity {
  NONE = "NONE",
  MILD = "MILD",
  MODERATE = "MODERATE",
  MODERATELY_SEVERE = "MODERATELY_SEVERE",
  SEVERE = "SEVERE",
}

export interface PHQ9SurveyRequest {
  q1LittleInterest: number
  q2FeelingDown: number
  q3SleepProblems: number
  q4FeelingTired: number
  q5AppetiteProblems: number
  q6FeelingBad: number
  q7Concentration: number
  q8MovingSpeaking: number
  q9SelfHarm: number
  [key: string]: number | string | undefined;
}
