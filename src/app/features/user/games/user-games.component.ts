import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../../core/services/project.service';
import { Project, ProjectType } from '../../../core/models/project.model';

@Component({
  selector: 'app-user-games',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-white mb-2">Juegos Desarrollados</h1>
        <p class="text-gray-400">Experiencias interactivas y entretenimiento digital</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (game of games(); track game.id) {
          <div (click)="openModal(game)" class="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-pink-500/20 hover:border-pink-500/50 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20">
            <div class="relative h-56 overflow-hidden">
              <img [src]="game.imageUrl" [alt]="game.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              
              <div class="absolute top-4 right-4 px-3 py-1 bg-pink-600/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold shadow-lg">
                <i class="pi pi-star mr-1"></i> Game
              </div>

              <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div class="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white font-semibold">
                  <i class="pi pi-eye mr-2"></i>Ver Detalles
                </div>
              </div>
            </div>

            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
                {{ game.title }}
              </h3>
              <p class="text-gray-400 text-sm mb-4 line-clamp-2">{{ game.description }}</p>
              
              <div class="flex flex-wrap gap-2">
                @for (tech of game.technologies.slice(0, 3); track tech) {
                  <span class="px-3 py-1 bg-pink-600/20 text-pink-300 text-xs rounded-lg font-medium border border-pink-500/30">
                    {{ tech }}
                  </span>
                }
                @if (game.technologies.length > 3) {
                  <span class="px-3 py-1 bg-red-600/20 text-red-300 text-xs rounded-lg font-medium">
                    +{{ game.technologies.length - 3 }}
                  </span>
                }
              </div>
            </div>

            <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          </div>
        }
      </div>

      @if (selectedGame()) {
        <div (click)="closeModal()" class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div (click)="$event.stopPropagation()" class="bg-slate-800/90 backdrop-blur-xl rounded-3xl max-w-3xl w-full border border-pink-500/30 overflow-hidden shadow-2xl shadow-pink-500/20 animate-scaleIn">
            <div class="relative h-80 overflow-hidden">
              <img [src]="selectedGame()!.imageUrl" [alt]="selectedGame()!.title" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
              
              <button (click)="closeModal()" class="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl transition-all">
                <i class="pi pi-times text-white text-xl"></i>
              </button>

              <div class="absolute bottom-6 left-6 right-6">
                <h2 class="text-4xl font-bold text-white mb-2">{{ selectedGame()!.title }}</h2>
                <div class="flex items-center gap-2">
                  <span class="px-3 py-1 bg-pink-600/90 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
                    <i class="pi pi-star mr-1"></i> Juego
                  </span>
                </div>
              </div>
            </div>

            <div class="p-8">
              <p class="text-gray-300 text-lg leading-relaxed mb-6">{{ selectedGame()!.description }}</p>
              
              <div class="mb-6">
                <h3 class="text-sm font-semibold text-pink-400 mb-3 uppercase tracking-wider">Tecnologías Utilizadas</h3>
                <div class="flex flex-wrap gap-2">
                  @for (tech of selectedGame()!.technologies; track tech) {
                    <span class="px-4 py-2 bg-gradient-to-r from-pink-600 to-red-600 text-white text-sm rounded-xl font-semibold shadow-lg">
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>

              <div class="flex gap-4">
                @if (selectedGame()!.link) {
                  <a [href]="selectedGame()!.link" target="_blank" class="flex-1 px-6 py-4 bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-500 hover:to-red-500 text-white text-center rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-pink-500/30">
                    <i class="pi pi-play mr-2"></i>Jugar Ahora
                  </a>
                }
                @if (selectedGame()!.downloadUrl) {
                  <a [href]="selectedGame()!.downloadUrl" target="_blank" class="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-center rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-purple-500/30">
                    <i class="pi pi-download mr-2"></i>Descargar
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
export class UserGamesComponent {
  projectService = inject(ProjectService);
  selectedGame = signal<Project | null>(null);

  games = () => this.projectService.projects().filter(p => p.type === ProjectType.GAME);

  openModal(game: Project): void {
    this.selectedGame.set(game);
  }

  closeModal(): void {
    this.selectedGame.set(null);
  }
}
