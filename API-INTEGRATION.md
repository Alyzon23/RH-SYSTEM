# Integración de APIs - Portfolio App

## 📦 Servicios Implementados

### 1. **AuthService** - Autenticación
- `register(data)` - Registrar nuevo usuario
- `login(email, password)` - Iniciar sesión
- `getProfile()` - Obtener perfil del usuario autenticado
- `logout()` - Cerrar sesión
- `isAuthenticated()` - Verificar si está autenticado
- `isAdmin()` - Verificar si es administrador
- `isCollaborator()` - Verificar si es colaborador o admin

### 2. **UserService** - Gestión de Usuarios
- `getAllUsers()` - Obtener todos los usuarios (ADMIN/COLLABORATOR)
- `getUserById(id)` - Obtener usuario por ID
- `createUser(data)` - Crear nuevo usuario (ADMIN)
- `updateUser(id, data)` - Actualizar usuario
- `deleteUser(id)` - Eliminar usuario (ADMIN)

### 3. **ProjectService** - Gestión de Proyectos
- `getProjects()` - Obtener todos los proyectos
- `getActiveProjects()` - Obtener proyectos activos
- `getProjectById(id)` - Obtener proyecto por ID
- `getProjectsByType(type)` - Filtrar proyectos por tipo (local)
- `createProject(data)` - Crear proyecto (ADMIN/COLLABORATOR)
- `updateProject(id, data)` - Actualizar proyecto (ADMIN/COLLABORATOR)
- `deleteProject(id)` - Eliminar proyecto (ADMIN)

### 4. **AnalyticsService** - Analíticas
- `trackVisit(page, referrer)` - Registrar visita
- `getStats()` - Obtener estadísticas (ADMIN/COLLABORATOR)
- `getRecentVisits()` - Obtener visitas recientes (ADMIN/COLLABORATOR)

## 🔧 Configuración

### 1. URL de la API
Edita `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api' // Cambia según tu backend
};
```

### 2. Interceptor HTTP
El interceptor `authInterceptor` agrega automáticamente el token JWT a todas las peticiones HTTP.

## 💡 Ejemplos de Uso

### Login
```typescript
import { Component, inject } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { Router } from '@angular/router';

export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  onLogin(email: string, password: string) {
    this.authService.login(email, password).subscribe({
      next: (response) => {
        console.log('Login exitoso:', response.user);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Error de login:', error);
        alert('Credenciales incorrectas');
      }
    });
  }
}
```

### Obtener Proyectos
```typescript
import { Component, inject, OnInit } from '@angular/core';
import { ProjectService } from './core/services/project.service';

export class ProjectsComponent implements OnInit {
  projectService = inject(ProjectService);
  projects = this.projectService.projects; // Signal

  ngOnInit() {
    this.projectService.getProjects().subscribe();
  }
}
```

### Crear Proyecto
```typescript
import { Component, inject } from '@angular/core';
import { ProjectService } from './core/services/project.service';
import { ProjectType } from './core/models/project.model';

export class CreateProjectComponent {
  projectService = inject(ProjectService);

  createProject() {
    this.projectService.createProject({
      title: 'Mi Proyecto',
      description: 'Descripción del proyecto',
      type: ProjectType.APP,
      technologies: ['Angular', 'NestJS'],
      imageUrl: 'https://example.com/image.jpg',
      demoUrl: 'https://demo.com',
      githubUrl: 'https://github.com/user/repo'
    }).subscribe({
      next: (project) => console.log('Proyecto creado:', project),
      error: (error) => console.error('Error:', error)
    });
  }
}
```

### Track Analytics
```typescript
import { Component, inject, OnInit } from '@angular/core';
import { AnalyticsService } from './core/services/analytics.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

export class AppComponent implements OnInit {
  analyticsService = inject(AnalyticsService);
  router = inject(Router);

  ngOnInit() {
    // Track cada cambio de ruta
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.analyticsService.trackVisit(event.url, document.referrer).subscribe();
    });
  }
}
```

### Obtener Estadísticas
```typescript
import { Component, inject, OnInit, signal } from '@angular/core';
import { AnalyticsService } from './core/services/analytics.service';

export class DashboardComponent implements OnInit {
  analyticsService = inject(AnalyticsService);
  stats = signal<any>(null);

  ngOnInit() {
    this.analyticsService.getStats().subscribe({
      next: (data) => this.stats.set(data),
      error: (error) => console.error('Error:', error)
    });
  }
}
```

### Gestión de Usuarios
```typescript
import { Component, inject, OnInit, signal } from '@angular/core';
import { UserService } from './core/services/user.service';

export class UsersComponent implements OnInit {
  userService = inject(UserService);
  users = signal<any[]>([]);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => this.users.set(data),
      error: (error) => console.error('Error:', error)
    });
  }

  deleteUser(id: string) {
    if (confirm('¿Eliminar usuario?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.loadUsers(),
        error: (error) => console.error('Error:', error)
      });
    }
  }
}
```

## 🔐 Permisos y Roles

| Acción | PUBLIC | USER | COLLABORATOR | ADMIN |
|--------|--------|------|--------------|-------|
| Ver proyectos | ✅ | ✅ | ✅ | ✅ |
| Crear proyectos | ❌ | ❌ | ✅ | ✅ |
| Editar proyectos | ❌ | ❌ | ✅ | ✅ |
| Eliminar proyectos | ❌ | ❌ | ❌ | ✅ |
| Ver usuarios | ❌ | ❌ | ✅ | ✅ |
| Crear usuarios | ❌ | ❌ | ❌ | ✅ |
| Ver analytics | ❌ | ❌ | ✅ | ✅ |

## 🛡️ Guards

Usa el guard existente para proteger rutas:

```typescript
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAdmin()) {
    return true;
  }
  
  router.navigate(['/']);
  return false;
};

export const collaboratorGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isCollaborator()) {
    return true;
  }
  
  router.navigate(['/']);
  return false;
};
```

## 📝 Notas Importantes

1. **Token JWT**: Se guarda automáticamente en localStorage al hacer login/register
2. **Interceptor**: Agrega el token a todas las peticiones HTTP automáticamente
3. **Signals**: Los servicios usan signals de Angular para reactividad
4. **Error Handling**: Siempre maneja errores en el subscribe
5. **Logout**: Limpia token y usuario del localStorage

## 🚀 Próximos Pasos

1. Actualiza tus componentes existentes para usar los nuevos servicios
2. Implementa manejo de errores global
3. Agrega loading states
4. Implementa refresh token si es necesario
5. Agrega validaciones de formularios
