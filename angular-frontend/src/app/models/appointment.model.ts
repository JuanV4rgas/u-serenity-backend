export interface Appointment {
  id: number
  patient: any
  professional: any
  scheduledAt: string
  status: AppointmentStatus
  notes?: string
  cancellationReason?: string
  createdAt: string
  updatedAt: string
}

export enum AppointmentStatus {
  SCHEDULED = "SCHEDULED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  NO_SHOW = "NO_SHOW",
}

export interface AppointmentRequest {
  professionalId: number
  scheduledAt: string
  notes?: string
}
