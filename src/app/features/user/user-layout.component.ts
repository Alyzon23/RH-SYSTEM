import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <aside class="w-72 bg-gradient-to-b from-slate-700/80 via-slate-800/50 to-slate-800/50 backdrop-blur-xl border-r border-indigo-500/20 shadow-2xl flex flex-col">
        <div class="p-4 flex-1 flex flex-col">
          <div class="mb-1 text-center">
            <img src="/logoRH.png" alt="RH SYSTEM" class="w-full h-auto object-contain" />
          </div>
          
          <div class="mb-4 text-center">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full border border-indigo-500/30">
              <i class="pi pi-user text-indigo-400"></i>
              <span class="text-gray-200 text-sm font-semibold">Usuario</span>
            </div>
          </div>
          
          <nav class="space-y-2">
            <a routerLink="/user/info" routerLinkActive="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30" 
               [routerLinkActiveOptions]="{exact: false}"
               class="group flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-slate-700/50 transition-all">
              <i class="pi pi-info-circle text-lg group-hover:scale-110 transition-transform"></i>
              <span class="font-medium">Información</span>
            </a>
            <a routerLink="/user/apps" routerLinkActive="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30" 
               [routerLinkActiveOptions]="{exact: false}"
               class="group flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-slate-700/50 transition-all">
              <i class="pi pi-mobile text-lg group-hover:scale-110 transition-transform"></i>
              <span class="font-medium">Apps</span>
            </a>
            <a routerLink="/user/websites" routerLinkActive="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30" 
               [routerLinkActiveOptions]="{exact: false}"
               class="group flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-slate-700/50 transition-all">
              <i class="pi pi-globe text-lg group-hover:scale-110 transition-transform"></i>
              <span class="font-medium">Páginas Web</span>
            </a>
            <a routerLink="/user/games" routerLinkActive="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30" 
               [routerLinkActiveOptions]="{exact: false}"
               class="group flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-slate-700/50 transition-all">
              <i class="pi pi-star text-lg group-hover:scale-110 transition-transform"></i>
              <span class="font-medium">Juegos</span>
            </a>
          </nav>

          <div class="flex-1"></div>

          <button (click)="logout()" class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all border border-red-500/30">
            <i class="pi pi-sign-out"></i>
            <span class="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main class="flex-1 overflow-y-auto">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class UserLayoutComponent {
  authService = inject(AuthService);
  router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
