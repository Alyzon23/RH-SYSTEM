// EJEMPLOS DE USO DE LOS SERVICIOS

import { Component, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { ProjectService } from '../core/services/project.service';
import { UserService } from '../core/services/user.service';
import { AnalyticsService } from '../core/services/analytics.service';
import { ProjectType } from '../core/models/project.model';

@Component({
  selector: 'app-example',
  template: ''
})
export class ExampleComponent {
  private authService = inject(AuthService);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private analyticsService = inject(AnalyticsService);

  // ============ AUTENTICACIÓN ============
  
  register() {
    this.authService.register({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    }).subscribe({
      next: (response) => {
        console.log('Usuario registrado:', response.user);
        console.log('Token:', response.token);
      },
      error: (error) => console.error('Error:', error)
    });
  }

  login() {
    this.authService.login('john@example.com', 'password123').subscribe({
      next: (response) => {
        console.log('Login exitoso:', response.user);
      },
      error: (error) => console.error('Error:', error)
    });
  }

  getProfile() {
    this.authService.getProfile().subscribe({
      next: (user) => console.log('Perfil:', user),
      error: (error) => console.error('Error:', error)
    });
  }

  logout() {
    this.authService.logout();
  }

  checkAuth() {
    const isAuth = this.authService.isAuthenticated();
    const isAdmin = this.authService.isAdmin();
    const isCollab = this.authService.isCollaborator();
    console.log({ isAuth, isAdmin, isCollab });
  }

  // ============ USUARIOS ============

  getAllUsers() {
    this.userService.getAllUsers().subscribe({
      next: (users) => console.log('Usuarios:', users),
      error: (error) => console.error('Error:', error)
    });
  }

  getUserById(id: string) {
    this.userService.getUserById(id).subscribe({
      next: (user) => console.log('Usuario:', user),
      error: (error) => console.error('Error:', error)
    });
  }

  createUser() {
    this.userService.createUser({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123',
      role: 'COLLABORATOR',
      position: 'Manager',
      department: 'HR',
      phone: '+1234567890'
    }).subscribe({
      next: (user) => console.log('Usuario creado:', user),
      error: (error) => console.error('Error:', error)
    });
  }

  updateUser(id: string) {
    this.userService.updateUser(id, {
      name: 'John Updated',
      position: 'Senior Developer',
      phone: '+0987654321'
    }).subscribe({
      next: (user) => console.log('Usuario actualizado:', user),
      error: (error) => console.error('Error:', error)
    });
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe({
      next: () => console.log('Usuario eliminado'),
      error: (error) => console.error('Error:', error)
    });
  }

  // ============ PROYECTOS ============

  getProjects() {
    this.projectService.getProjects().subscribe({
      next: (projects) => console.log('Proyectos:', projects),
      error: (error) => console.error('Error:', error)
    });
  }

  getActiveProjects() {
    this.projectService.getActiveProjects().subscribe({
      next: (projects) => console.log('Proyectos activos:', projects),
      error: (error) => console.error('Error:', error)
    });
  }

  getProjectById(id: string) {
    this.projectService.getProjectById(id).subscribe({
      next: (project) => console.log('Proyecto:', project),
      error: (error) => console.error('Error:', error)
    });
  }

  getProjectsByType() {
    const apps = this.projectService.getProjectsByType(ProjectType.APP);
    const websites = this.projectService.getProjectsByType(ProjectType.WEBSITE);
    const games = this.projectService.getProjectsByType(ProjectType.GAME);
    console.log({ apps, websites, games });
  }

  createProject() {
    this.projectService.createProject({
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution',
      type: ProjectType.APP,
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      imageUrl: 'https://example.com/image.jpg',
      demoUrl: 'https://demo.example.com',
      githubUrl: 'https://github.com/user/repo',
      startDate: '2024-01-01',
      endDate: '2024-06-01'
    }).subscribe({
      next: (project) => console.log('Proyecto creado:', project),
      error: (error) => console.error('Error:', error)
    });
  }

  updateProject(id: string) {
    this.projectService.updateProject(id, {
      title: 'Updated Title',
      description: 'Updated description',
      isActive: false
    }).subscribe({
      next: (project) => console.log('Proyecto actualizado:', project),
      error: (error) => console.error('Error:', error)
    });
  }

  deleteProject(id: string) {
    this.projectService.deleteProject(id).subscribe({
      next: () => console.log('Proyecto eliminado'),
      error: (error) => console.error('Error:', error)
    });
  }

  // ============ ANALYTICS ============

  trackVisit() {
    this.analyticsService.trackVisit('/home', document.referrer).subscribe({
      next: (visit) => console.log('Visita registrada:', visit),
      error: (error) => console.error('Error:', error)
    });
  }

  getStats() {
    this.analyticsService.getStats().subscribe({
      next: (stats) => {
        console.log('Total visitas:', stats.totalVisits);
        console.log('Visitas hoy:', stats.visitsToday);
        console.log('Visitas últimos 7 días:', stats.visitsLast7Days);
        console.log('Páginas más vistas:', stats.pageViews);
        console.log('Visitas diarias:', stats.dailyVisits);
      },
      error: (error) => console.error('Error:', error)
    });
  }

  getRecentVisits() {
    this.analyticsService.getRecentVisits().subscribe({
      next: (visits) => console.log('Visitas recientes:', visits),
      error: (error) => console.error('Error:', error)
    });
  }
}
