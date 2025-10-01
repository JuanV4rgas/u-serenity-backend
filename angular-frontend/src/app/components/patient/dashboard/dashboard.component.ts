import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import { EmergencyButtonComponent } from "../../shared/emergency-button/emergency-button.component"
import type { AuthService } from "../../../services/auth.service"
import type { AppointmentService } from "../../../services/appointment.service"
import type { EmotionService } from "../../../services/emotion.service"
import type { Phq9Service } from "../../../services/phq9.service"
import type { Appointment } from "../../../models/appointment.model"
import type { EmotionEntry } from "../../../models/emotion.model"
import type { PHQ9Survey } from "../../../models/phq9.model"

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, EmergencyButtonComponent],
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.css"],
})
export class DashboardComponent implements OnInit {
  upcomingAppointments: Appointment[] = []
  recentEmotions: EmotionEntry[] = []
  latestSurvey: PHQ9Survey | null = null
  loading = true

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private emotionService: EmotionService,
    private phq9Service: Phq9Service,
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser()
    if (user) {
      this.loadDashboardData(user.userId)
    }
  }

  loadDashboardData(patientId: number): void {
    this.appointmentService.getPatientAppointments(patientId).subscribe({
      next: (appointments) => {
        this.upcomingAppointments = appointments
          .filter((apt) => apt.status === "SCHEDULED" && new Date(apt.scheduledAt) > new Date())
          .slice(0, 3)
      },
    })

    this.emotionService.getPatientEntries(patientId).subscribe({
      next: (emotions) => {
        this.recentEmotions = emotions.slice(0, 5)
        this.loading = false
      },
    })

    this.phq9Service.getLatestSurvey(patientId).subscribe({
      next: (survey) => {
        this.latestSurvey = survey
      },
      error: () => {
        this.latestSurvey = null
      },
    })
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

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }
}
