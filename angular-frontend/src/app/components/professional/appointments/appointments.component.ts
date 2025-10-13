import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { AppointmentService } from "../../../services/appointment.service"
import { AuthService } from "../../../services/auth.service"
import { Appointment } from "../../../models/appointment.model"

@Component({
  selector: "app-professional-appointments",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./appointments.component.html",
  styleUrls: ["./appointments.component.css"],
})
export class ProfessionalAppointmentsComponent implements OnInit {
  appointments: Appointment[] = []
  filteredAppointments: Appointment[] = []
  loading = false
  error = ""
  filterStatus = "ALL"
  searchTerm = ""

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.loadAppointments()
  }

  loadAppointments(): void {
    this.loading = true
    const user = this.authService.getCurrentUser();
    const userId = user?.userId;

    if (typeof userId === "number") {
      this.appointmentService.getProfessionalAppointments(userId).subscribe({
        next: (data) => {
          this.appointments = data
          this.applyFilters()
          this.loading = false
        },
        error: (err) => {
          this.error = "Error al cargar las citas"
          this.loading = false
        },
      })
    } else {
      this.error = "No se pudo obtener el identificador del profesional";
      this.loading = false;
    }
  }

  applyFilters(): void {
    let filtered = [...this.appointments]

    if (this.filterStatus !== "ALL") {
      filtered = filtered.filter((apt) => apt.status === this.filterStatus)
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase()
      filtered = filtered.filter(
        (apt) =>
          apt.patient?.firstName?.toLowerCase().includes(term) ||
          apt.patient?.lastName?.toLowerCase().includes(term) ||
          apt.patient?.email?.toLowerCase().includes(term),
      )
    }

    this.filteredAppointments = filtered
  }

  onFilterChange(): void {
    this.applyFilters()
  }

  onSearchChange(): void {
    this.applyFilters()
  }

  completeAppointment(appointmentId: number): void {
    if (!confirm("¿Marcar esta cita como completada?")) {
      return
    }

    this.appointmentService.completeAppointment(appointmentId).subscribe({
      next: () => {
        this.loadAppointments()
      },
      error: (err) => {
        this.error = "Error al completar la cita"
      },
    })
  }

  cancelAppointment(appointmentId: number): void {
    if (!confirm("¿Estás seguro de que deseas cancelar esta cita?")) {
      return
    }

    this.appointmentService.cancelAppointment(appointmentId).subscribe({
      next: () => {
        this.loadAppointments()
      },
      error: (err) => {
        this.error = "Error al cancelar la cita"
      },
    })
  }

  getStatusClass(status: string): string {
    switch (status) {
      case "SCHEDULED":
        return "status-scheduled"
      case "COMPLETED":
        return "status-completed"
      case "CANCELLED":
        return "status-cancelled"
      default:
        return ""
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case "SCHEDULED":
        return "Programada"
      case "COMPLETED":
        return "Completada"
      case "CANCELLED":
        return "Cancelada"
      default:
        return status
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  getUpcomingCount(): number {
    return this.appointments.filter((apt) => apt.status === "SCHEDULED").length
  }

  getCompletedCount(): number {
    return this.appointments.filter((apt) => apt.status === "COMPLETED").length
  }
}
