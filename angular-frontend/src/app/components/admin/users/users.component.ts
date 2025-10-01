import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import type { AdminService } from "../../../services/admin.service"

@Component({
  selector: "app-users",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./users.component.html",
  styleUrls: ["./users.component.css"],
})
export class UsersComponent implements OnInit {
  users: any[] = []
  filteredUsers: any[] = []
  loading = false
  error = ""
  searchTerm = ""
  filterRole = "ALL"
  showEditModal = false
  selectedUser: any = null

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadUsers()
  }

  loadUsers(): void {
    this.loading = true

    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data
        this.applyFilters()
        this.loading = false
      },
      error: (err) => {
        this.error = "Error al cargar los usuarios"
        this.loading = false
      },
    })
  }

  applyFilters(): void {
    let filtered = [...this.users]

    if (this.filterRole !== "ALL") {
      filtered = filtered.filter((user) => user.role === this.filterRole)
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase()
      filtered = filtered.filter(
        (user) =>
          user.firstName?.toLowerCase().includes(term) ||
          user.lastName?.toLowerCase().includes(term) ||
          user.email?.toLowerCase().includes(term),
      )
    }

    this.filteredUsers = filtered
  }

  onFilterChange(): void {
    this.applyFilters()
  }

  onSearchChange(): void {
    this.applyFilters()
  }

  openEditModal(user: any): void {
    this.selectedUser = { ...user }
    this.showEditModal = true
  }

  closeEditModal(): void {
    this.showEditModal = false
    this.selectedUser = null
  }

  updateUser(): void {
    if (!this.selectedUser) return

    this.adminService.updateUser(this.selectedUser.id, this.selectedUser).subscribe({
      next: () => {
        this.loadUsers()
        this.closeEditModal()
      },
      error: (err) => {
        this.error = "Error al actualizar el usuario"
      },
    })
  }

  deleteUser(userId: number): void {
    if (!confirm("¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.")) {
      return
    }

    this.adminService.deleteUser(userId).subscribe({
      next: () => {
        this.loadUsers()
      },
      error: (err) => {
        this.error = "Error al eliminar el usuario"
      },
    })
  }

  toggleUserStatus(userId: number, currentStatus: boolean): void {
    const action = currentStatus ? "desactivar" : "activar"
    if (!confirm(`¿Estás seguro de que deseas ${action} este usuario?`)) {
      return
    }

    this.adminService.toggleUserStatus(userId).subscribe({
      next: () => {
        this.loadUsers()
      },
      error: (err) => {
        this.error = `Error al ${action} el usuario`
      },
    })
  }

  getRoleBadgeClass(role: string): string {
    switch (role) {
      case "PATIENT":
        return "badge-patient"
      case "PROFESSIONAL":
        return "badge-professional"
      case "ADMIN":
        return "badge-admin"
      default:
        return ""
    }
  }

  getRoleText(role: string): string {
    switch (role) {
      case "PATIENT":
        return "Paciente"
      case "PROFESSIONAL":
        return "Profesional"
      case "ADMIN":
        return "Administrador"
      default:
        return role
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }
}
