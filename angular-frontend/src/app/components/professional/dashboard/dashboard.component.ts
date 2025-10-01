import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import type { AuthService } from "../../../services/auth.service"
import type { AppointmentService } from "../../../services/appointment.service"
import type { AlertService } from "../../../services/alert.service"
import type { UserService } from "../../../services/user.service"
import type { Appointment } from "../../../models/appointment.model"
import type { Alert } from "../../../models/alert.model"

@Component({
  selector: "app-professional-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.css"],
})
export class ProfessionalDashboardComponent implements OnInit {
  todayAppointments: Appointment[] = []
  upcomingAppointments: Appointment[] = []
  unresolvedAlerts: Alert[] = []
  totalPatients = 0
  loading = true

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private alertService: AlertService,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser()
    if (user) {
      this.loadDashboardData(user.userId)
    }
  }

  loadDashboardData(professionalId: number): void {
    const today = new Date()
    const startOfDay = new Date(today.setHours(0, 0, 0, 0)).toISOString()
    const endOfDay = new Date(today.setHours(23, 59, 59, 999)).toISOString()

    this.appointmentService.getProfessionalAppointmentsInRange(professionalId, startOfDay, endOfDay).subscribe({
      next: (appointments) => {
        this.todayAppointments = appointments.filter((apt) => apt.status === "SCHEDULED")
      },
    })

    this.appointmentService.getProfessionalAppointments(professionalId).subscribe({
      next: (appointments) => {
        this.upcomingAppointments = appointments
          .filter((apt) => apt.status === "SCHEDULED" && new Date(apt.scheduledAt) > new Date())
          .slice(0, 5)
        this.loading = false
      },
    })

    this.alertService.getAllUnresolvedAlerts().subscribe({
      next: (alerts) => {
        this.unresolvedAlerts = alerts.slice(0, 5)
      },
    })

    this.userService.getAllPatients().subscribe({
      next: (patients) => {
        this.totalPatients = patients.length
      },
    })
  }

  getAlertTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      CONSECUTIVE_NEGATIVE_EMOTIONS: "Emociones Negativas",
      EMERGENCY_MESSAGE: "Mensaje de Emergencia",
      HIGH_PHQ9_SCORE: "PHQ-9 Alto",
      MISSED_APPOINTMENTS: "Citas Perdidas",
    }
    return labels[type] || type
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

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }
}
