import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type ActivatedRoute, type Router, RouterLink } from "@angular/router"
import type { AuthService } from "../../../services/auth.service"

@Component({
  selector: "app-verify-email",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./verify-email.component.html",
  styleUrls: ["./verify-email.component.css"],
})
export class VerifyEmailComponent implements OnInit {
  verifying = true
  success = false
  errorMessage = ""

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get("token")

    if (!token) {
      this.verifying = false
      this.errorMessage = "Token de verificación no encontrado"
      return
    }

    this.authService.verifyEmail(token).subscribe({
      next: () => {
        this.verifying = false
        this.success = true
        setTimeout(() => {
          this.router.navigate(["/login"])
        }, 3000)
      },
      error: (error) => {
        this.verifying = false
        this.errorMessage = "Token inválido o expirado"
      },
    })
  }
}
