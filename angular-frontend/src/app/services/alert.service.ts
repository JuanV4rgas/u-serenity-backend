import { Injectable } from "@angular/core"
import  { HttpClient } from "@angular/common/http"
import  { Observable } from "rxjs"
import  { Alert } from "../models/alert.model"

@Injectable({
  providedIn: "root",
})
export class AlertService {
  private apiUrl = "http://localhost:8080/api/alerts"

  constructor(private http: HttpClient) {}

  getPatientAlerts(patientId: number): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${this.apiUrl}/patient/${patientId}`)
  }

  getAllUnresolvedAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${this.apiUrl}/unresolved`)
  }

  resolveAlert(alertId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${alertId}/resolve`, {})
  }
}
