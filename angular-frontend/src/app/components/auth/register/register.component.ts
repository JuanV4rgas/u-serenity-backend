import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { type Router, RouterLink } from "@angular/router"
import type { AuthService } from "../../../services/auth.service"
import { type RegisterRequest, UserRole } from "../../../models/user.model"

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./register.component.html",
  styleUrls: ["./register.component.css"],
})
export class RegisterComponent {
  registerData: RegisterRequest = {
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: UserRole.PATIENT,
  }
  confirmPassword = ""
  errorMessage = ""
  loading = false
  UserRole = UserRole

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    if (this.registerData.password !== this.confirmPassword) {
      this.errorMessage = "Las contraseñas no coinciden"
      return
    }

    this.loading = true
    this.errorMessage = ""

    this.authService.register(this.registerData).subscribe({
      next: (response) => {
        const role = response.role.toLowerCase()
        this.router.navigate([`/${role}/dashboard`])
      },
      error: (error) => {
        this.errorMessage = error.error?.message || "Error al registrar usuario"
        this.loading = false
      },
    })
  }
}
