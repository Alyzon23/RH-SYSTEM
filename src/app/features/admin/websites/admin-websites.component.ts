import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../../core/services/project.service';
import { Project, ProjectType } from '../../../core/models/project.model';

@Component({
  selector: 'app-admin-websites',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-white">Gestión de Páginas Web</h1>
        <button (click)="showForm.set(!showForm())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg">
          <i class="pi pi-plus mr-2"></i>Nueva Página
        </button>
      </div>

      @if (showForm()) {
        <div class="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 mb-8 shadow-xl">
          <h3 class="text-2xl font-bold text-white mb-6">{{ editingId() ? 'Editar' : 'Agregar' }} Página Web</h3>
          <form (ngSubmit)="addWebsite()" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Nombre del Sitio</label>
                <div class="relative">
                  <i class="pi pi-globe absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.title" name="title" required class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all" placeholder="Nombre del sitio" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                <div class="relative">
                  <i class="pi pi-image absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.imageUrl" name="image" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all" placeholder="https://..." />
                </div>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
              <div class="relative">
                <i class="pi pi-align-left absolute left-4 top-4 text-gray-500"></i>
                <textarea [(ngModel)]="form.description" name="desc" rows="3" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all" placeholder="Describe el sitio web..."></textarea>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">URL del Sitio</label>
              <div class="relative">
                <i class="pi pi-link absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                <input [(ngModel)]="form.link" name="link" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all" placeholder="https://..." />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Tecnologías</label>
              <div class="relative">
                <i class="pi pi-code absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                <input [(ngModel)]="techInput" name="tech" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all" placeholder="React, Node.js, MongoDB" />
              </div>
            </div>
            <div class="flex gap-4">
              <button type="submit" class="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105">
                <i class="pi pi-check mr-2"></i>{{ editingId() ? 'Actualizar' : 'Guardar' }}
              </button>
              <button type="button" (click)="showForm.set(false)" class="px-8 py-3 bg-slate-700/50 hover:bg-slate-700 text-gray-300 rounded-xl font-semibold transition-all">
                <i class="pi pi-times mr-2"></i>Cancelar
              </button>
            </div>
          </form>
        </div>
      }

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (web of websites(); track web.id) {
          <div class="group bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
            <div class="relative overflow-hidden">
              <img [src]="web.imageUrl" class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-2">{{ web.title }}</h3>
              <p class="text-gray-400 text-sm mb-4 line-clamp-2">{{ web.description }}</p>
              @if (web.technologies && web.technologies.length > 0) {
                <div class="flex flex-wrap gap-2 mb-4">
                  @for (tech of web.technologies.slice(0, 3); track tech) {
                    <span class="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">{{ tech }}</span>
                  }
                </div>
              }
              <div class="flex gap-2">
                <button (click)="editWebsite(web)" class="flex-1 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-xl transition-all font-medium border border-purple-500/30">
                  <i class="pi pi-pencil mr-2"></i>Editar
                </button>
                <button (click)="deleteWebsite(web.id)" class="flex-1 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all font-medium border border-red-500/30">
                  <i class="pi pi-trash mr-2"></i>Eliminar
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class AdminWebsitesComponent {
  projectService = inject(ProjectService);
  showForm = signal(false);
  editingId = signal<string | null>(null);
  form: any = { title: '', description: '', imageUrl: '', link: '' };
  techInput = '';

  websites = this.projectService.projects;

  editWebsite(web: Project): void {
    this.form = { ...web };
    this.techInput = web.technologies?.join(', ') || '';
    this.editingId.set(web.id);
    this.showForm.set(true);
  }

  addWebsite(): void {
    const web: Project = {
      id: this.editingId() || Date.now().toString(),
      ...this.form,
      type: ProjectType.WEBSITE,
      technologies: this.techInput.split(',').map(t => t.trim()).filter(t => t),
      createdAt: new Date().toISOString()
    };
    
    if (this.editingId()) {
      this.projectService.deleteProject(this.editingId()!);
    }
    
    this.projectService.addProject(web);
    this.form = { title: '', description: '', imageUrl: '', link: '' };
    this.techInput = '';
    this.editingId.set(null);
    this.showForm.set(false);
  }

  deleteWebsite(id: string): void {
    if (confirm('¿Eliminar?')) this.projectService.deleteProject(id);
  }
}
