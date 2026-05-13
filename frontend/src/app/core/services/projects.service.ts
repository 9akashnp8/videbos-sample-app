import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project, CreateProjectPayload } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly base = '/api/v1/projects';

  constructor(private http: HttpClient) {}

  list(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.base}/`);
  }

  get(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.base}/${id}/`);
  }

  create(payload: CreateProjectPayload): Observable<Project> {
    return this.http.post<Project>(`${this.base}/`, payload);
  }

  update(id: number, payload: Partial<CreateProjectPayload>): Observable<Project> {
    return this.http.patch<Project>(`${this.base}/${id}/`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}/`);
  }
}
