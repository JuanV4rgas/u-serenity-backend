import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { Router } from "@angular/router"
import type { AdminService } from "../../../services/admin.service"

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.css"],
})
export class AdminDashboardComponent implements OnInit {
  stats = {
    totalUsers: 0,
    totalPatients: 0,
    totalProfessionals: 0,
    totalAdmins: 0,
    pendingVerifications: 0,
    totalAppointments: 0,
    activeAlerts: 0,
    totalEmotionEntries: 0,
  }

  recentActivity: any[] = []
  loading = false
  error = ""

  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadDashboardData()
  }

  loadDashboardData(): void {
    this.loading = true

    this.adminService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats = data
        this.loading = false
      },
      error: (err) => {
        this.error = "Error al cargar las estadísticas"
        this.loading = false
      },
    })

    this.adminService.getRecentActivity().subscribe({
      next: (data) => {
        this.recentActivity = data
      },
      error: (err) => {
        console.error("Error al cargar actividad reciente", err)
      },
    })
  }

  navigateToUsers(): void {
    this.router.navigate(["/admin/users"])
  }

  navigateToVerifications(): void {
    this.router.navigate(["/admin/verify-professionals"])
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }
}
