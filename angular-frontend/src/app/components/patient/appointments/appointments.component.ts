import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import type { Router } from "@angular/router"
import type { AppointmentService } from "../../../services/appointment.service"
import type { AuthService } from "../../../services/auth.service"
import type { Appointment } from "../../../models/appointment.model"

@Component({
  selector: "app-patient-appointments",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./appointments.component.html",
  styleUrls: ["./appointments.component.css"],
})
export class PatientAppointmentsComponent implements OnInit {
  appointments: Appointment[] = []
  professionals: any[] = []
  loading = false
  error = ""
  showNewAppointmentModal = false

  newAppointment = {
    professionalId: 0,
    dateTime: "",
    notes: "",
  }

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadAppointments()
    this.loadProfessionals()
  }

  loadAppointments(): void {
    this.loading = true
    const userId = this.authService.getCurrentUserId()

    this.appointmentService.getPatientAppointments(userId).subscribe({
      next: (data) => {
        this.appointments = data
        this.loading = false
      },
      error: (err) => {
        this.error = "Error al cargar las citas"
        this.loading = false
      },
    })
  }

  loadProfessionals(): void {
    this.appointmentService.getAvailableProfessionals().subscribe({
      next: (data) => {
        this.professionals = data
      },
      error: (err) => {
        console.error("Error al cargar profesionales", err)
      },
    })
  }

  openNewAppointmentModal(): void {
    this.showNewAppointmentModal = true
  }

  closeNewAppointmentModal(): void {
    this.showNewAppointmentModal = false
    this.newAppointment = {
      professionalId: 0,
      dateTime: "",
      notes: "",
    }
  }

  createAppointment(): void {
    if (!this.newAppointment.professionalId || !this.newAppointment.dateTime) {
      this.error = "Por favor completa todos los campos requeridos"
      return
    }

    this.loading = true
    this.appointmentService.createAppointment(this.newAppointment).subscribe({
      next: (appointment) => {
        this.appointments.unshift(appointment)
        this.closeNewAppointmentModal()
        this.loading = false
      },
      error: (err) => {
        this.error = "Error al crear la cita"
        this.loading = false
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
}
