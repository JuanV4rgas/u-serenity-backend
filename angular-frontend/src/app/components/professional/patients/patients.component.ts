import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterLink } from "@angular/router"
import { NavbarComponent } from "../../shared/navbar/navbar.component"
import type { UserService } from "../../../services/user.service"
import type { User } from "../../../models/user.model"

@Component({
  selector: "app-patients",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent],
  templateUrl: "./patients.component.html",
  styleUrls: ["./patients.component.css"],
})
export class PatientsComponent implements OnInit {
  patients: User[] = []
  filteredPatients: User[] = []
  searchTerm = ""
  loading = true

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadPatients()
  }

  loadPatients(): void {
    this.userService.getAllPatients().subscribe({
      next: (patients) => {
        this.patients = patients
        this.filteredPatients = patients
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  filterPatients(): void {
    const term = this.searchTerm.toLowerCase()
    this.filteredPatients = this.patients.filter(
      (patient) =>
        patient.firstName.toLowerCase().includes(term) ||
        patient.lastName.toLowerCase().includes(term) ||
        patient.email.toLowerCase().includes(term),
    )
  }

  getInitials(patient: User): string {
    return `${patient.firstName[0]}${patient.lastName[0]}`.toUpperCase()
  }
}
