import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import type { PHQ9Survey, PHQ9SurveyRequest } from "../models/phq9.model"

@Injectable({
  providedIn: "root",
})
export class Phq9Service {
  private apiUrl = "http://localhost:8080/api/phq9"

  constructor(private http: HttpClient) {}

  createSurvey(patientId: number, request: PHQ9SurveyRequest): Observable<PHQ9Survey> {
    return this.http.post<PHQ9Survey>(`${this.apiUrl}/patient/${patientId}`, request)
  }

  getPatientSurveys(patientId: number): Observable<PHQ9Survey[]> {
    return this.http.get<PHQ9Survey[]>(`${this.apiUrl}/patient/${patientId}`)
  }

  getLatestSurvey(patientId: number): Observable<PHQ9Survey> {
    return this.http.get<PHQ9Survey>(`${this.apiUrl}/patient/${patientId}/latest`)
  }
}
