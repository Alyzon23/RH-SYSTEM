import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../../core/services/project.service';
import { Project, ProjectType } from '../../../core/models/project.model';

@Component({
  selector: 'app-admin-apps',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-white">Gestión de Apps</h1>
        <button (click)="showForm.set(!showForm())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg">
          <i class="pi pi-plus mr-2"></i>Nueva App
        </button>
      </div>

      @if (showForm()) {
        <div class="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-indigo-500/20 mb-8 shadow-xl">
          <h3 class="text-2xl font-bold text-white mb-6">{{ editingId() ? 'Editar' : 'Agregar' }} App</h3>
          <form (ngSubmit)="addApp()" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Nombre de la App</label>
                <div class="relative">
                  <i class="pi pi-mobile absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.title" name="title" required class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" placeholder="Nombre de la app" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                <div class="relative">
                  <i class="pi pi-image absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.imageUrl" name="image" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" placeholder="https://..." />
                </div>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
              <div class="relative">
                <i class="pi pi-align-left absolute left-4 top-4 text-gray-500"></i>
                <textarea [(ngModel)]="form.description" name="desc" rows="3" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" placeholder="Describe la app..."></textarea>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">URL del APK o Subir Archivo</label>
              <div class="space-y-3">
                <div class="relative">
                  <i class="pi pi-link absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.apkUrl" name="apk" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" placeholder="https://... o sube un archivo" />
                </div>
                <div class="flex items-center gap-3">
                  <label class="flex-1 cursor-pointer">
                    <div class="flex items-center justify-center gap-2 px-4 py-3 bg-indigo-500/10 hover:bg-indigo-500/20 border-2 border-dashed border-indigo-500/30 rounded-xl transition-all">
                      <i class="pi pi-upload text-indigo-400"></i>
                      <span class="text-indigo-400 font-medium">{{ uploadedFileName || 'Seleccionar APK' }}</span>
                    </div>
                    <input type="file" accept=".apk" (change)="onFileSelected($event)" class="hidden" />
                  </label>
                  @if (uploadedFileName) {
                    <button type="button" (click)="clearFile()" class="px-4 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all">
                      <i class="pi pi-times"></i>
                    </button>
                  }
                </div>
                <p class="text-xs text-gray-500">Sube un archivo APK o ingresa una URL. El archivo se subirá al backend.</p>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Tecnologías</label>
              <div class="relative">
                <i class="pi pi-code absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                <input [(ngModel)]="techInput" name="tech" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" placeholder="Angular, Ionic, Firebase" />
              </div>
            </div>
            <div class="flex gap-4">
              <button type="submit" class="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105">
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
        @for (app of apps(); track app.id) {
          <div class="group bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20">
            <div class="relative overflow-hidden">
              <img [src]="app.imageUrl" class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-2">{{ app.title }}</h3>
              <p class="text-gray-400 text-sm mb-4 line-clamp-2">{{ app.description }}</p>
              @if (app.technologies && app.technologies.length > 0) {
                <div class="flex flex-wrap gap-2 mb-4">
                  @for (tech of app.technologies.slice(0, 3); track tech) {
                    <span class="px-3 py-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 text-xs rounded-full border border-indigo-500/30">{{ tech }}</span>
                  }
                </div>
              }
              <div class="flex gap-2">
                <button (click)="editApp(app)" class="flex-1 px-4 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-400 rounded-xl transition-all font-medium border border-indigo-500/30">
                  <i class="pi pi-pencil mr-2"></i>Editar
                </button>
                <button (click)="deleteApp(app.id)" class="flex-1 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all font-medium border border-red-500/30">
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
export class AdminAppsComponent {
  projectService = inject(ProjectService);
  showForm = signal(false);
  editingId = signal<string | null>(null);
  form: any = { title: '', description: '', imageUrl: '', apkUrl: '' };
  techInput = '';
  uploadedFile: File | null = null;
  uploadedFileName = '';

  apps = this.projectService.projects;

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.name.endsWith('.apk')) {
      this.uploadedFile = file;
      this.uploadedFileName = file.name;
      // TODO: Cuando implementes el backend, aquí subirás el archivo
      // Por ahora solo guardamos el nombre del archivo
      this.form.apkUrl = `[ARCHIVO: ${file.name}]`;
    }
  }

  clearFile(): void {
    this.uploadedFile = null;
    this.uploadedFileName = '';
    this.form.apkUrl = '';
  }

  editApp(app: Project): void {
    this.form = { ...app };
    this.techInput = app.technologies?.join(', ') || '';
    this.editingId.set(app.id);
    this.showForm.set(true);
  }

  addApp(): void {
    // TODO: Si hay archivo, primero subirlo al backend y obtener la URL
    // if (this.uploadedFile) {
    //   const formData = new FormData();
    //   formData.append('file', this.uploadedFile);
    //   // Llamar al servicio de backend para subir
    //   // this.form.apkUrl = urlDelBackend;
    // }

    const app: Project = {
      id: this.editingId() || Date.now().toString(),
      ...this.form,
      type: ProjectType.APP,
      technologies: this.techInput.split(',').map(t => t.trim()).filter(t => t),
      createdAt: new Date().toISOString()
    };
    
    if (this.editingId()) {
      this.projectService.deleteProject(this.editingId()!);
    }
    
    this.projectService.addProject(app);
    this.form = { title: '', description: '', imageUrl: '', apkUrl: '' };
    this.techInput = '';
    this.clearFile();
    this.editingId.set(null);
    this.showForm.set(false);
  }

  deleteApp(id: string): void {
    if (confirm('¿Eliminar?')) this.projectService.deleteProject(id);
  }
}
