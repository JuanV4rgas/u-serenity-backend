import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AppointmentStatus = "Confirmada" | "Pendiente" | "Reagendada";

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-card.component.html',
  styleUrls: ['./appointment-card.component.css']
})
export class AppointmentCardComponent {
  @Input() professionalName: string = '';
  @Input() date: string = '';
  @Input() time: string = '';
  @Input() status: AppointmentStatus = 'Pendiente';
  @Output() onModify = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();

  getStatusColor(status: string): string {
    switch (status) {
      case "Confirmada":
        return "bg-green-100 text-green-800";
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800";
      case "Reagendada":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }

  handleModify(): void {
    this.onModify.emit();
  }

  handleCancel(): void {
    this.onCancel.emit();
  }
}
