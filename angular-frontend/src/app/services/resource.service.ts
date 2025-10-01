import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import type { Resource, ResourceType } from "../models/resource.model"

@Injectable({
  providedIn: "root",
})
export class ResourceService {
  private apiUrl = "http://localhost:8080/api/resources"

  constructor(private http: HttpClient) {}

  getAllResources(): Observable<Resource[]> {
    return this.http.get<Resource[]>(this.apiUrl)
  }

  getResourcesByType(type: ResourceType): Observable<Resource[]> {
    return this.http.get<Resource[]>(`${this.apiUrl}/type/${type}`)
  }
}
