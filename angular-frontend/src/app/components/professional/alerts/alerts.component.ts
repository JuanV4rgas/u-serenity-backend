import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import type { AlertService } from "../../../services/alert.service"
import type { Alert } from "../../../models/alert.model"

@Component({
  selector: "app-alerts",
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: "./alerts.component.html",
  styleUrls: ["./alerts.component.css"],
})
export class AlertsComponent implements OnInit {
  alerts: Alert[] = []
  loading = true

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.loadAlerts()
  }

  loadAlerts(): void {
    this.alertService.getAllUnresolvedAlerts().subscribe({
      next: (alerts) => {
        this.alerts = alerts
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  resolveAlert(alertId: number): void {
    this.alertService.resolveAlert(alertId).subscribe({
      next: () => {
        this.alerts = this.alerts.filter((alert) => alert.id !== alertId)
      },
    })
  }

  getAlertTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      CONSECUTIVE_NEGATIVE_EMOTIONS: "Emociones Negativas Consecutivas",
      EMERGENCY_MESSAGE: "Mensaje de Emergencia",
      HIGH_PHQ9_SCORE: "Puntaje PHQ-9 Alto",
      MISSED_APPOINTMENTS: "Citas Perdidas",
    }
    return labels[type] || type
  }

  getAlertTypeColor(type: string): string {
    switch (type) {
      case "EMERGENCY_MESSAGE":
        return "bg-red-100 text-red-800 border-red-200"
      case "HIGH_PHQ9_SCORE":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "CONSECUTIVE_NEGATIVE_EMOTIONS":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-blue-100 text-blue-800 border-blue-200"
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
