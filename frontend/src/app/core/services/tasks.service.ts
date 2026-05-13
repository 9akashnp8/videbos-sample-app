import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, CreateTaskPayload, UpdateTaskStatusPayload } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly base = '/api/v1/tasks';

  constructor(private http: HttpClient) {}

  list(projectId: number): Observable<Task[]> {
    const params = new HttpParams().set('project', projectId);
    return this.http.get<Task[]>(`${this.base}/`, { params });
  }

  get(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.base}/${id}/`);
  }

  create(payload: CreateTaskPayload): Observable<Task> {
    return this.http.post<Task>(`${this.base}/`, payload);
  }

  update(id: number, payload: Partial<CreateTaskPayload>): Observable<Task> {
    return this.http.patch<Task>(`${this.base}/${id}/`, payload);
  }

  updateStatus(id: number, payload: UpdateTaskStatusPayload): Observable<Task> {
    return this.http.patch<Task>(`${this.base}/${id}/status/`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}/`);
  }
}
