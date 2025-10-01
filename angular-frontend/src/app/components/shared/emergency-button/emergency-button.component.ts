import { Component, Input } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { Router } from "@angular/router"

@Component({
  selector: "app-emergency-button",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./emergency-button.component.html",
  styleUrls: ["./emergency-button.component.css"],
})
export class EmergencyButtonComponent {
  @Input() position: "fixed" | "relative" = "fixed"
  showModal = false

  constructor(private router: Router) {}

  openEmergencyModal(): void {
    this.showModal = true
  }

  closeModal(): void {
    this.showModal = false
  }

  goToChat(): void {
    this.showModal = false
    this.router.navigate(["/patient/chat"], { queryParams: { emergency: true } })
  }
}
