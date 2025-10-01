import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { type ActivatedRoute, type Router, RouterLink } from "@angular/router"
import type { AuthService } from "../../../services/auth.service"

@Component({
  selector: "app-reset-password",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./reset-password.component.html",
  styleUrls: ["./reset-password.component.css"],
})
export class ResetPasswordComponent implements OnInit {
  token = ""
  newPassword = ""
  confirmPassword = ""
  loading = false
  success = false
  errorMessage = ""

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get("token") || ""
    if (!this.token) {
      this.errorMessage = "Token de recuperación no encontrado"
    }
  }

  onSubmit(): void {
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = "Las contraseñas no coinciden"
      return
    }

    this.loading = true
    this.errorMessage = ""

    this.authService.resetPassword(this.token, this.newPassword).subscribe({
      next: () => {
        this.loading = false
        this.success = true
        setTimeout(() => {
          this.router.navigate(["/login"])
        }, 3000)
      },
      error: (error) => {
        this.loading = false
        this.errorMessage = "Error al restablecer la contraseña. El token puede haber expirado."
      },
    })
  }
}
