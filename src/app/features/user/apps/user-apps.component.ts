import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../../core/services/project.service';
import { Project, ProjectType } from '../../../core/models/project.model';

@Component({
  selector: 'app-user-apps',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-white mb-2">Apps Desarrolladas</h1>
        <p class="text-gray-400">Aplicaciones móviles innovadoras y funcionales</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (app of apps(); track app.id) {
          <div (click)="openModal(app)" class="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-indigo-500/20 hover:border-indigo-500/50 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20">
            <!-- Imagen con overlay -->
            <div class="relative h-56 overflow-hidden">
              <img [src]="app.imageUrl" [alt]="app.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              
              <!-- Badge de tipo -->
              <div class="absolute top-4 right-4 px-3 py-1 bg-indigo-600/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold shadow-lg">
                <i class="pi pi-mobile mr-1"></i> App
              </div>

              <!-- Botón de ver más -->
              <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div class="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white font-semibold">
                  <i class="pi pi-eye mr-2"></i>Ver Detalles
                </div>
              </div>
            </div>

            <!-- Contenido -->
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                {{ app.title }}
              </h3>
              <p class="text-gray-400 text-sm mb-4 line-clamp-2">{{ app.description }}</p>
              
              <!-- Tecnologías -->
              <div class="flex flex-wrap gap-2">
                @for (tech of app.technologies.slice(0, 3); track tech) {
                  <span class="px-3 py-1 bg-indigo-600/20 text-indigo-300 text-xs rounded-lg font-medium border border-indigo-500/30">
                    {{ tech }}
                  </span>
                }
                @if (app.technologies.length > 3) {
                  <span class="px-3 py-1 bg-purple-600/20 text-purple-300 text-xs rounded-lg font-medium">
                    +{{ app.technologies.length - 3 }}
                  </span>
                }
              </div>
            </div>

            <!-- Efecto de brillo en hover -->
            <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          </div>
        }
      </div>

      <!-- Modal -->
      @if (selectedApp()) {
        <div (click)="closeModal()" class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div (click)="$event.stopPropagation()" class="bg-slate-800/90 backdrop-blur-xl rounded-3xl max-w-3xl w-full border border-indigo-500/30 overflow-hidden shadow-2xl shadow-purple-500/20 animate-scaleIn">
            <!-- Imagen del modal -->
            <div class="relative h-80 overflow-hidden">
              <img [src]="selectedApp()!.imageUrl" [alt]="selectedApp()!.title" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
              
              <!-- Botón cerrar -->
              <button (click)="closeModal()" class="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl transition-all">
                <i class="pi pi-times text-white text-xl"></i>
              </button>

              <!-- Título sobre la imagen -->
              <div class="absolute bottom-6 left-6 right-6">
                <h2 class="text-4xl font-bold text-white mb-2">{{ selectedApp()!.title }}</h2>
                <div class="flex items-center gap-2">
                  <span class="px-3 py-1 bg-indigo-600/90 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
                    <i class="pi pi-mobile mr-1"></i> Aplicación Móvil
                  </span>
                </div>
              </div>
            </div>

            <!-- Contenido del modal -->
            <div class="p-8">
              <p class="text-gray-300 text-lg leading-relaxed mb-6">{{ selectedApp()!.description }}</p>
              
              <!-- Tecnologías -->
              <div class="mb-6">
                <h3 class="text-sm font-semibold text-indigo-400 mb-3 uppercase tracking-wider">Tecnologías Utilizadas</h3>
                <div class="flex flex-wrap gap-2">
                  @for (tech of selectedApp()!.technologies; track tech) {
                    <span class="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm rounded-xl font-semibold shadow-lg">
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>

              <!-- Botones de acción -->
              <div class="flex gap-4">
                @if (selectedApp()!.apkUrl) {
                  <a [href]="selectedApp()!.apkUrl" target="_blank" class="flex-1 px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-center rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-indigo-500/30">
                    <i class="pi pi-download mr-2"></i>Descargar APK
                  </a>
                }
                <button (click)="closeModal()" class="px-6 py-4 bg-slate-700/50 hover:bg-slate-700 text-gray-300 rounded-xl font-semibold transition-all">
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes scaleIn {
      from { transform: scale(0.9); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .animate-fadeIn {
      animation: fadeIn 0.2s ease-out;
    }
    .animate-scaleIn {
      animation: scaleIn 0.3s ease-out;
    }
  `]
})
export class UserAppsComponent {
  projectService = inject(ProjectService);
  selectedApp = signal<Project | null>(null);

  apps = () => this.projectService.projects().filter(p => p.type === ProjectType.APP);

  openModal(app: Project): void {
    this.selectedApp.set(app);
  }

  closeModal(): void {
    this.selectedApp.set(null);
  }
}
