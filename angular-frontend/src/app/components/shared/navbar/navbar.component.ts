import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type Router, RouterLink } from "@angular/router"
import type { AuthService } from "../../../services/auth.service"
import type { AuthResponse } from "../../../models/user.model"

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.css"],
})
export class NavbarComponent implements OnInit {
  currentUser: AuthResponse | null = null
  mobileMenuOpen = false

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user
    })
  }

  logout(): void {
    this.authService.logout()
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen
  }

  getInitials(): string {
    if (!this.currentUser) return ""
    return `${this.currentUser.firstName[0]}${this.currentUser.lastName[0]}`.toUpperCase()
  }
}
