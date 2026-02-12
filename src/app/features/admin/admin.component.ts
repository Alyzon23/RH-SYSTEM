import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { Project, ProjectType } from '../../core/models/project.model';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex h-screen bg-gothic-dark">
      <!-- Sidebar -->
      <aside class="w-64 bg-gothic-darker border-r border-gothic-purple/30">
        <div class="p-6">
          <h2 class="text-2xl font-bold bg-gradient-to-r from-gothic-accent to-gothic-accent-light bg-clip-text text-transparent mb-8">
            Admin Panel
          </h2>
          
          <nav class="space-y-2">
            <button 
              (click)="activeSection.set('info')"
              [class.bg-gothic-accent/20]="activeSection() === 'info'"
              [class.text-gothic-accent]="activeSection() === 'info'"
              class="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-gothic-accent/10 transition-colors flex items-center gap-3">
              <i class="pi pi-info-circle"></i>
              Información
            </button>
            
            <button 
              (click)="activeSection.set('apps')"
              [class.bg-gothic-accent/20]="activeSection() === 'apps'"
              [class.text-gothic-accent]="activeSection() === 'apps'"
              class="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-gothic-accent/10 transition-colors flex items-center gap-3">
              <i class="pi pi-mobile"></i>
              Apps Desarrolladas
            </button>
            
            <button 
              (click)="activeSection.set('websites')"
              [class.bg-gothic-accent/20]="activeSection() === 'websites'"
              [class.text-gothic-accent]="activeSection() === 'websites'"
              class="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-gothic-accent/10 transition-colors flex items-center gap-3">
              <i class="pi pi-globe"></i>
              Páginas Web
            </button>
            
            <button 
              (click)="activeSection.set('games')"
              [class.bg-gothic-accent/20]="activeSection() === 'games'"
              [class.text-gothic-accent]="activeSection() === 'games'"
              class="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-gothic-accent/10 transition-colors flex items-center gap-3">
              <i class="pi pi-star"></i>
              Juegos
            </button>
            
            <button 
              (click)="activeSection.set('collaborators')"
              [class.bg-gothic-accent/20]="activeSection() === 'collaborators'"
              [class.text-gothic-accent]="activeSection() === 'collaborators'"
              class="w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-gothic-accent/10 transition-colors flex items-center gap-3">
              <i class="pi pi-users"></i>
              Colaboradores
            </button>
          </nav>
          
          <button 
            (click)="logout()"
            class="w-full mt-8 px-4 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors flex items-center gap-3">
            <i class="pi pi-sign-out"></i>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto p-8">
        <!-- Información -->
        @if (activeSection() === 'info') {
          <div>
            <h1 class="text-3xl font-bold text-white mb-6">Información Personal</h1>
            <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl p-6 border border-gothic-purple/30">
              <form class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
                  <input type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" placeholder="Tu nombre" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Título Profesional</label>
                  <input type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" placeholder="Ej: Desarrollador Full Stack" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
                  <textarea rows="4" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" placeholder="Cuéntanos sobre ti"></textarea>
                </div>
                <button type="button" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                  Guardar Cambios
                </button>
              </form>
            </div>
          </div>
        }

        <!-- Apps -->
        @if (activeSection() === 'apps') {
          <div>
            <div class="flex justify-between items-center mb-6">
              <h1 class="text-3xl font-bold text-white">Apps Desarrolladas</h1>
              <button (click)="showAddForm.set(!showAddForm())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                <i class="pi pi-plus mr-2"></i>Nueva App
              </button>
            </div>

            @if (showAddForm()) {
              <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl p-6 border border-gothic-purple/30 mb-6">
                <h3 class="text-xl font-semibold text-white mb-4">Agregar App</h3>
                <form (ngSubmit)="addProject(ProjectType.APP)" class="space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Nombre de la App</label>
                      <input [(ngModel)]="newProject.title" name="title" type="text" required class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                      <input [(ngModel)]="newProject.imageUrl" name="imageUrl" type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
                    <textarea [(ngModel)]="newProject.description" name="description" rows="3" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent"></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">URL del APK</label>
                    <input [(ngModel)]="newProject.link" name="link" type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Tecnologías (separadas por coma)</label>
                    <input [(ngModel)]="technologiesInput" name="technologies" type="text" placeholder="Angular, Ionic, Firebase" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                  </div>
                  <div class="flex gap-4">
                    <button type="submit" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                      Guardar
                    </button>
                    <button type="button" (click)="showAddForm.set(false)" class="px-6 py-2 bg-gray-600/20 text-gray-300 rounded-lg hover:bg-gray-600/30 transition-colors">
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            }

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (app of getApps(); track app.id) {
                <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl overflow-hidden border border-gothic-purple/30">
                  <img [src]="app.imageUrl" [alt]="app.title" class="w-full h-48 object-cover" />
                  <div class="p-4">
                    <h4 class="text-lg font-bold text-white mb-2">{{ app.title }}</h4>
                    <p class="text-gray-400 text-sm mb-3">{{ app.description }}</p>
                    <div class="flex gap-2 mb-3">
                      @for (tech of app.technologies; track tech) {
                        <span class="px-2 py-1 bg-gothic-accent/20 text-gothic-accent-light text-xs rounded">{{ tech }}</span>
                      }
                    </div>
                    <button (click)="deleteProject(app.id)" class="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors">
                      <i class="pi pi-trash mr-2"></i>Eliminar
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- Websites -->
        @if (activeSection() === 'websites') {
          <div>
            <div class="flex justify-between items-center mb-6">
              <h1 class="text-3xl font-bold text-white">Páginas Web Desarrolladas</h1>
              <button (click)="showAddForm.set(!showAddForm())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                <i class="pi pi-plus mr-2"></i>Nueva Página
              </button>
            </div>

            @if (showAddForm()) {
              <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl p-6 border border-gothic-purple/30 mb-6">
                <h3 class="text-xl font-semibold text-white mb-4">Agregar Página Web</h3>
                <form (ngSubmit)="addProject(ProjectType.WEBSITE)" class="space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Nombre del Sitio</label>
                      <input [(ngModel)]="newProject.title" name="title" type="text" required class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                      <input [(ngModel)]="newProject.imageUrl" name="imageUrl" type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
                    <textarea [(ngModel)]="newProject.description" name="description" rows="3" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent"></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">URL del Sitio</label>
                    <input [(ngModel)]="newProject.link" name="link" type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Tecnologías (separadas por coma)</label>
                    <input [(ngModel)]="technologiesInput" name="technologies" type="text" placeholder="Angular, Node.js, MongoDB" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                  </div>
                  <div class="flex gap-4">
                    <button type="submit" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                      Guardar
                    </button>
                    <button type="button" (click)="showAddForm.set(false)" class="px-6 py-2 bg-gray-600/20 text-gray-300 rounded-lg hover:bg-gray-600/30 transition-colors">
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            }

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (web of getWebsites(); track web.id) {
                <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl overflow-hidden border border-gothic-purple/30">
                  <img [src]="web.imageUrl" [alt]="web.title" class="w-full h-48 object-cover" />
                  <div class="p-4">
                    <h4 class="text-lg font-bold text-white mb-2">{{ web.title }}</h4>
                    <p class="text-gray-400 text-sm mb-3">{{ web.description }}</p>
                    <div class="flex gap-2 mb-3">
                      @for (tech of web.technologies; track tech) {
                        <span class="px-2 py-1 bg-gothic-accent/20 text-gothic-accent-light text-xs rounded">{{ tech }}</span>
                      }
                    </div>
                    <button (click)="deleteProject(web.id)" class="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors">
                      <i class="pi pi-trash mr-2"></i>Eliminar
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- Games -->
        @if (activeSection() === 'games') {
          <div>
            <div class="flex justify-between items-center mb-6">
              <h1 class="text-3xl font-bold text-white">Juegos Desarrollados</h1>
              <button (click)="showAddForm.set(!showAddForm())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                <i class="pi pi-plus mr-2"></i>Nuevo Juego
              </button>
            </div>

            @if (showAddForm()) {
              <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl p-6 border border-gothic-purple/30 mb-6">
                <h3 class="text-xl font-semibold text-white mb-4">Agregar Juego</h3>
                <form (ngSubmit)="addProject(ProjectType.GAME)" class="space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Nombre del Juego</label>
                      <input [(ngModel)]="newProject.title" name="title" type="text" required class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                      <input [(ngModel)]="newProject.imageUrl" name="imageUrl" type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
                    <textarea [(ngModel)]="newProject.description" name="description" rows="3" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent"></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">URL del Juego</label>
                    <input [(ngModel)]="newProject.link" name="link" type="text" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Tecnologías (separadas por coma)</label>
                    <input [(ngModel)]="technologiesInput" name="technologies" type="text" placeholder="Unity, C#, Blender" class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                  </div>
                  <div class="flex gap-4">
                    <button type="submit" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                      Guardar
                    </button>
                    <button type="button" (click)="showAddForm.set(false)" class="px-6 py-2 bg-gray-600/20 text-gray-300 rounded-lg hover:bg-gray-600/30 transition-colors">
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            }

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (game of getGames(); track game.id) {
                <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl overflow-hidden border border-gothic-purple/30">
                  <img [src]="game.imageUrl" [alt]="game.title" class="w-full h-48 object-cover" />
                  <div class="p-4">
                    <h4 class="text-lg font-bold text-white mb-2">{{ game.title }}</h4>
                    <p class="text-gray-400 text-sm mb-3">{{ game.description }}</p>
                    <div class="flex gap-2 mb-3">
                      @for (tech of game.technologies; track tech) {
                        <span class="px-2 py-1 bg-gothic-accent/20 text-gothic-accent-light text-xs rounded">{{ tech }}</span>
                      }
                    </div>
                    <button (click)="deleteProject(game.id)" class="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors">
                      <i class="pi pi-trash mr-2"></i>Eliminar
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- Collaborators -->
        @if (activeSection() === 'collaborators') {
          <div>
            <div class="flex justify-between items-center mb-6">
              <h1 class="text-3xl font-bold text-white">Colaboradores</h1>
              <button (click)="showAddCollaborator.set(!showAddCollaborator())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                <i class="pi pi-plus mr-2"></i>Nuevo Colaborador
              </button>
            </div>

            @if (showAddCollaborator()) {
              <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl p-6 border border-gothic-purple/30 mb-6">
                <h3 class="text-xl font-semibold text-white mb-4">Agregar Colaborador</h3>
                <form (ngSubmit)="addCollaborator()" class="space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
                      <input [(ngModel)]="newCollaborator.name" name="name" type="text" required class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <input [(ngModel)]="newCollaborator.email" name="email" type="email" required class="w-full px-4 py-2 bg-gothic-dark/50 border border-gothic-purple/30 rounded-lg text-white focus:outline-none focus:border-gothic-accent" />
                    </div>
                  </div>
                  <div class="flex gap-4">
                    <button type="submit" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg hover:from-gothic-accent-light hover:to-gothic-accent transition-all">
                      Agregar
                    </button>
                    <button type="button" (click)="showAddCollaborator.set(false)" class="px-6 py-2 bg-gray-600/20 text-gray-300 rounded-lg hover:bg-gray-600/30 transition-colors">
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            }

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (collab of collaborators(); track collab.email) {
                <div class="bg-gothic-purple/10 backdrop-blur-lg rounded-xl p-6 border border-gothic-purple/30">
                  <div class="flex items-center gap-4 mb-4">
                    <div class="w-16 h-16 bg-gothic-accent/20 rounded-full flex items-center justify-center text-gothic-accent text-2xl font-bold">
                      {{ collab.name.charAt(0) }}
                    </div>
                    <div class="flex-1">
                      <h4 class="text-white font-semibold text-lg">{{ collab.name }}</h4>
                      <p class="text-gray-400 text-sm">{{ collab.email }}</p>
                    </div>
                  </div>
                  <button (click)="removeCollaborator(collab.email)" class="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors">
                    <i class="pi pi-trash mr-2"></i>Eliminar
                  </button>
                </div>
              }
            </div>
          </div>
        }
      </main>
    </div>
  `
})
export class AdminComponent {
  projectService = inject(ProjectService);
  authService = inject(AuthService);
  router = inject(Router);
  
  activeSection = signal<'info' | 'apps' | 'websites' | 'games' | 'collaborators'>('info');
  showAddForm = signal(false);
  showAddCollaborator = signal(false);
  
  ProjectType = ProjectType;
  
  newProject: any = { title: '', description: '', imageUrl: '', link: '', technologies: [] };
  technologiesInput = '';
  
  newCollaborator = { name: '', email: '' };
  collaborators = signal([
    { name: 'Juan Pérez', email: 'juan@example.com' },
    { name: 'María García', email: 'maria@example.com' }
  ]);

  getApps() {
    return this.projectService.getProjectsByType(ProjectType.APP);
  }

  getWebsites() {
    return this.projectService.getProjectsByType(ProjectType.WEBSITE);
  }

  getGames() {
    return this.projectService.getProjectsByType(ProjectType.GAME);
  }

  addProject(type: ProjectType): void {
    const project: Project = {
      id: Date.now().toString(),
      title: this.newProject.title,
      description: this.newProject.description,
      type: type,
      imageUrl: this.newProject.imageUrl || 'https://via.placeholder.com/400x300/2d1b4e/8b5cf6?text=Project',
      link: this.newProject.link,
      apkUrl: type === ProjectType.APP ? this.newProject.link : undefined,
      technologies: this.technologiesInput.split(',').map(t => t.trim()).filter(t => t),
      createdAt: new Date(),
      featured: false
    };
    
    this.projectService.addProject(project);
    this.resetForm();
    this.showAddForm.set(false);
  }

  deleteProject(id: string): void {
    if (confirm('¿Estás seguro de eliminar este proyecto?')) {
      this.projectService.deleteProject(id);
    }
  }

  addCollaborator(): void {
    this.collaborators.update(collabs => [...collabs, { ...this.newCollaborator }]);
    this.newCollaborator = { name: '', email: '' };
    this.showAddCollaborator.set(false);
  }

  removeCollaborator(email: string): void {
    if (confirm('¿Estás seguro de eliminar este colaborador?')) {
      this.collaborators.update(collabs => collabs.filter(c => c.email !== email));
    }
  }

  resetForm(): void {
    this.newProject = { title: '', description: '', imageUrl: '', link: '', technologies: [] };
    this.technologiesInput = '';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
