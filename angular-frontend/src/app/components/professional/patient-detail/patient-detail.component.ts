import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type ActivatedRoute, RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import type { UserService } from "../../../services/user.service"
import type { EmotionService } from "../../../services/emotion.service"
import type { Phq9Service } from "../../../services/phq9.service"
import type { AppointmentService } from "../../../services/appointment.service"
import type { AlertService } from "../../../services/alert.service"
import type { User } from "../../../models/user.model"
import type { EmotionEntry } from "../../../models/emotion.model"
import type { PHQ9Survey } from "../../../models/phq9.model"
import type { Appointment } from "../../../models/appointment.model"
import type { Alert } from "../../../models/alert.model"

@Component({
  selector: "app-patient-detail",
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: "./patient-detail.component.html",
  styleUrls: ["./patient-detail.component.css"],
})
export class PatientDetailComponent implements OnInit {
  patient: User | null = null
  emotions: EmotionEntry[] = []
  surveys: PHQ9Survey[] = []
  appointments: Appointment[] = []
  alerts: Alert[] = []
  loading = true

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private emotionService: EmotionService,
    private phq9Service: Phq9Service,
    private appointmentService: AppointmentService,
    private alertService: AlertService,
  ) {}

  ngOnInit(): void {
    const patientId = Number(this.route.snapshot.paramMap.get("id"))
    if (patientId) {
      this.loadPatientData(patientId)
    }
  }

  loadPatientData(patientId: number): void {
    this.userService.getUserById(patientId).subscribe({
      next: (patient) => {
        this.patient = patient
      },
    })

    this.emotionService.getPatientEntries(patientId).subscribe({
      next: (emotions) => {
        this.emotions = emotions.slice(0, 10)
      },
    })

    this.phq9Service.getPatientSurveys(patientId).subscribe({
      next: (surveys) => {
        this.surveys = surveys
      },
    })

    this.appointmentService.getPatientAppointments(patientId).subscribe({
      next: (appointments) => {
        this.appointments = appointments
        this.loading = false
      },
    })

    this.alertService.getPatientAlerts(patientId).subscribe({
      next: (alerts) => {
        this.alerts = alerts
      },
    })
  }

  getInitials(): string {
    if (!this.patient) return ""
    return `${this.patient.firstName[0]}${this.patient.lastName[0]}`.toUpperCase()
  }

  getEmotionColor(intensity: number): string {
    if (intensity <= 3) return "text-red-600"
    if (intensity <= 6) return "text-yellow-600"
    return "text-green-600"
  }

  getSeverityColor(severity: string): string {
    switch (severity) {
      case "NONE":
        return "bg-green-100 text-green-800"
      case "MILD":
        return "bg-yellow-100 text-yellow-800"
      case "MODERATE":
        return "bg-orange-100 text-orange-800"
      case "MODERATELY_SEVERE":
        return "bg-red-100 text-red-800"
      case "SEVERE":
        return "bg-red-200 text-red-900"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  getAlertTypeColor(type: string): string {
    switch (type) {
      case "EMERGENCY_MESSAGE":
        return "bg-red-100 text-red-800"
      case "HIGH_PHQ9_SCORE":
        return "bg-orange-100 text-orange-800"
      case "CONSECUTIVE_NEGATIVE_EMOTIONS":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  resolveAlert(alertId: number): void {
    this.alertService.resolveAlert(alertId).subscribe({
      next: () => {
        this.alerts = this.alerts.filter((alert) => alert.id !== alertId)
      },
    })
  }
}
