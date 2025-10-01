import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { AdminService } from "../../../services/admin.service"

@Component({
  selector: "app-verify-professionals",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./verify-professionals.component.html",
  styleUrls: ["./verify-professionals.component.css"],
})
export class VerifyProfessionalsComponent implements OnInit {
  pendingProfessionals: any[] = []
  loading = false
  error = ""
  success = ""

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadPendingProfessionals()
  }

  loadPendingProfessionals(): void {
    this.loading = true

    this.adminService.getPendingProfessionals().subscribe({
      next: (data) => {
        this.pendingProfessionals = data
        this.loading = false
      },
      error: (err) => {
        this.error = "Error al cargar profesionales pendientes"
        this.loading = false
      },
    })
  }

  approveProfessional(professionalId: number): void {
    if (!confirm("¿Estás seguro de que deseas aprobar este profesional?")) {
      return
    }

    this.adminService.approveProfessional(professionalId).subscribe({
      next: () => {
        this.success = "Profesional aprobado exitosamente"
        this.loadPendingProfessionals()
        setTimeout(() => (this.success = ""), 3000)
      },
      error: (err) => {
        this.error = "Error al aprobar el profesional"
      },
    })
  }

  rejectProfessional(professionalId: number): void {
    const reason = prompt("Por favor ingresa el motivo del rechazo:")
    if (!reason) return

    this.adminService.rejectProfessional(professionalId, reason).subscribe({
      next: () => {
        this.success = "Profesional rechazado"
        this.loadPendingProfessionals()
        setTimeout(() => (this.success = ""), 3000)
      },
      error: (err) => {
        this.error = "Error al rechazar el profesional"
      },
    })
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
}
