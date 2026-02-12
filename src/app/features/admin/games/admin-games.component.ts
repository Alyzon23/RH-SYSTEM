import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../../core/services/project.service';
import { Project, ProjectType } from '../../../core/models/project.model';

@Component({
  selector: 'app-admin-games',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold text-white">Gestión de Juegos</h1>
        <button (click)="showForm.set(!showForm())" class="px-6 py-2 bg-gradient-to-r from-gothic-accent to-gothic-accent-light text-white rounded-lg">
          <i class="pi pi-plus mr-2"></i>Nuevo Juego
        </button>
      </div>

      @if (showForm()) {
        <div class="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-pink-500/20 mb-8 shadow-xl">
          <h3 class="text-2xl font-bold text-white mb-6">{{ editingId() ? 'Editar' : 'Agregar' }} Juego</h3>
          <form (ngSubmit)="addGame()" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Nombre del Juego</label>
                <div class="relative">
                  <i class="pi pi-star absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.title" name="title" required class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all" placeholder="Nombre del juego" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">URL de Imagen</label>
                <div class="relative">
                  <i class="pi pi-image absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input [(ngModel)]="form.imageUrl" name="image" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all" placeholder="https://..." />
                </div>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
              <div class="relative">
                <i class="pi pi-align-left absolute left-4 top-4 text-gray-500"></i>
                <textarea [(ngModel)]="form.description" name="desc" rows="3" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all" placeholder="Describe el juego..."></textarea>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">URL para Jugar o Subir Archivo</label>
                <div class="space-y-3">
                  <div class="relative">
                    <i class="pi pi-play absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                    <input [(ngModel)]="form.link" name="link" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all" placeholder="https://... o sube un archivo" />
                  </div>
                  <div class="flex items-center gap-3">
                    <label class="flex-1 cursor-pointer">
                      <div class="flex items-center justify-center gap-2 px-4 py-2 bg-pink-500/10 hover:bg-pink-500/20 border-2 border-dashed border-pink-500/30 rounded-xl transition-all">
                        <i class="pi pi-upload text-pink-400 text-sm"></i>
                        <span class="text-pink-400 font-medium text-sm">{{ uploadedPlayFileName || 'Subir Juego' }}</span>
                      </div>
                      <input type="file" (change)="onPlayFileSelected($event)" class="hidden" />
                    </label>
                    @if (uploadedPlayFileName) {
                      <button type="button" (click)="clearPlayFile()" class="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all">
                        <i class="pi pi-times"></i>
                      </button>
                    }
                  </div>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">URL para Descargar o Subir Archivo</label>
                <div class="space-y-3">
                  <div class="relative">
                    <i class="pi pi-download absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                    <input [(ngModel)]="form.downloadUrl" name="download" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all" placeholder="https://... o sube un archivo" />
                  </div>
                  <div class="flex items-center gap-3">
                    <label class="flex-1 cursor-pointer">
                      <div class="flex items-center justify-center gap-2 px-4 py-2 bg-pink-500/10 hover:bg-pink-500/20 border-2 border-dashed border-pink-500/30 rounded-xl transition-all">
                        <i class="pi pi-upload text-pink-400 text-sm"></i>
                        <span class="text-pink-400 font-medium text-sm">{{ uploadedDownloadFileName || 'Subir Instalador' }}</span>
                      </div>
                      <input type="file" (change)="onDownloadFileSelected($event)" class="hidden" />
                    </label>
                    @if (uploadedDownloadFileName) {
                      <button type="button" (click)="clearDownloadFile()" class="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all">
                        <i class="pi pi-times"></i>
                      </button>
                    }
                  </div>
                </div>
              </div>
            </div>
            <p class="text-xs text-gray-500">Sube archivos del juego o ingresa URLs. Los archivos se subirán al backend.</p>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Tecnologías</label>
              <div class="relative">
                <i class="pi pi-code absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                <input [(ngModel)]="techInput" name="tech" class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all" placeholder="Unity, C#, Blender" />
              </div>
            </div>
            <div class="flex gap-4">
              <button type="submit" class="px-8 py-3 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105">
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
        @for (game of games(); track game.id) {
          <div class="group bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20">
            <div class="relative overflow-hidden">
              <img [src]="game.imageUrl" class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-2">{{ game.title }}</h3>
              <p class="text-gray-400 text-sm mb-4 line-clamp-2">{{ game.description }}</p>
              @if (game.technologies && game.technologies.length > 0) {
                <div class="flex flex-wrap gap-2 mb-4">
                  @for (tech of game.technologies.slice(0, 3); track tech) {
                    <span class="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-pink-300 text-xs rounded-full border border-pink-500/30">{{ tech }}</span>
                  }
                </div>
              }
              <div class="flex gap-2">
                <button (click)="editGame(game)" class="flex-1 px-4 py-2 bg-pink-500/20 hover:bg-pink-500/30 text-pink-400 rounded-xl transition-all font-medium border border-pink-500/30">
                  <i class="pi pi-pencil mr-2"></i>Editar
                </button>
                <button (click)="deleteGame(game.id)" class="flex-1 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all font-medium border border-red-500/30">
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
export class AdminGamesComponent {
  projectService = inject(ProjectService);
  showForm = signal(false);
  editingId = signal<string | null>(null);
  form: any = { title: '', description: '', imageUrl: '', link: '', downloadUrl: '' };
  techInput = '';
  uploadedPlayFile: File | null = null;
  uploadedPlayFileName = '';
  uploadedDownloadFile: File | null = null;
  uploadedDownloadFileName = '';

  games = this.projectService.projects;

  onPlayFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.uploadedPlayFile = file;
      this.uploadedPlayFileName = file.name;
      // TODO: Cuando implementes el backend, aquí subirás el archivo
      this.form.link = `[ARCHIVO: ${file.name}]`;
    }
  }

  onDownloadFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.uploadedDownloadFile = file;
      this.uploadedDownloadFileName = file.name;
      // TODO: Cuando implementes el backend, aquí subirás el archivo
      this.form.downloadUrl = `[ARCHIVO: ${file.name}]`;
    }
  }

  clearPlayFile(): void {
    this.uploadedPlayFile = null;
    this.uploadedPlayFileName = '';
    this.form.link = '';
  }

  clearDownloadFile(): void {
    this.uploadedDownloadFile = null;
    this.uploadedDownloadFileName = '';
    this.form.downloadUrl = '';
  }

  editGame(game: Project): void {
    this.form = { ...game };
    this.techInput = game.technologies?.join(', ') || '';
    this.editingId.set(game.id);
    this.showForm.set(true);
  }

  addGame(): void {
    // TODO: Si hay archivos, primero subirlos al backend y obtener las URLs
    // if (this.uploadedPlayFile) {
    //   const formData = new FormData();
    //   formData.append('file', this.uploadedPlayFile);
    //   // Llamar al servicio de backend para subir
    //   // this.form.link = urlDelBackend;
    // }
    // if (this.uploadedDownloadFile) {
    //   const formData = new FormData();
    //   formData.append('file', this.uploadedDownloadFile);
    //   // Llamar al servicio de backend para subir
    //   // this.form.downloadUrl = urlDelBackend;
    // }

    const game: Project = {
      id: this.editingId() || Date.now().toString(),
      ...this.form,
      type: ProjectType.GAME,
      technologies: this.techInput.split(',').map(t => t.trim()).filter(t => t),
      createdAt: new Date().toISOString()
    };
    
    if (this.editingId()) {
      this.projectService.deleteProject(this.editingId()!);
    }
    
    this.projectService.addProject(game);
    this.form = { title: '', description: '', imageUrl: '', link: '', downloadUrl: '' };
    this.techInput = '';
    this.clearPlayFile();
    this.clearDownloadFile();
    this.editingId.set(null);
    this.showForm.set(false);
  }

  deleteGame(id: string): void {
    if (confirm('¿Eliminar?')) this.projectService.deleteProject(id);
  }
}
