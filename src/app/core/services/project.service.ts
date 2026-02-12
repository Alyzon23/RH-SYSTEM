import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Project, ProjectType, CreateProjectRequest, UpdateProjectRequest } from '../models/project.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projectsSignal = signal<Project[]>([]);
  projects = this.projectsSignal.asReadonly();
  private apiUrl = `${environment.apiUrl}/projects`;

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl).pipe(
      tap(projects => this.projectsSignal.set(projects))
    );
  }

  getActiveProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/active`).pipe(
      tap(projects => this.projectsSignal.set(projects))
    );
  }

  getProjectById(id: string): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/${id}`);
  }

  getProjectsByType(type: ProjectType): Project[] {
    return this.projectsSignal().filter(p => p.type === type);
  }

  createProject(data: CreateProjectRequest): Observable<Project> {
    return this.http.post<Project>(this.apiUrl, data).pipe(
      tap(project => this.projectsSignal.update(projects => [...projects, project]))
    );
  }

  addProject(project: Project): void {
    this.projectsSignal.update(projects => [...projects, project]);
  }

  updateProject(id: string, data: UpdateProjectRequest): Observable<Project> {
    return this.http.patch<Project>(`${this.apiUrl}/${id}`, data).pipe(
      tap(updated => this.projectsSignal.update(projects =>
        projects.map(p => p.id === id ? updated : p)
      ))
    );
  }

  deleteProject(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.projectsSignal.update(projects => projects.filter(p => p.id !== id)))
    );
  }
}
