export interface Alert {
  id: number
  patient: any
  type: AlertType
  message: string
  isResolved: boolean
  createdAt: string
}

export enum AlertType {
  CONSECUTIVE_NEGATIVE_EMOTIONS = "CONSECUTIVE_NEGATIVE_EMOTIONS",
  EMERGENCY_MESSAGE = "EMERGENCY_MESSAGE",
  HIGH_PHQ9_SCORE = "HIGH_PHQ9_SCORE",
  MISSED_APPOINTMENTS = "MISSED_APPOINTMENTS",
}
