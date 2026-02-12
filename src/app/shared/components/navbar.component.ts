import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    @if (authService.isAuthenticated()) {
      <nav class="fixed top-0 left-0 right-0 z-50 bg-gothic-darker/95 backdrop-blur-sm border-b border-gothic-purple/30">
        <div class="container mx-auto px-4 py-4">
          <div class="flex items-center justify-between">
            <a routerLink="/admin" class="text-2xl font-bold bg-gradient-to-r from-gothic-accent to-gothic-accent-light bg-clip-text text-transparent">
              Portfolio Admin
            </a>
            
            <button (click)="logout()" 
                    class="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors">
              <i class="pi pi-sign-out mr-2"></i>Salir
            </button>
          </div>
        </div>
      </nav>
    }
  `
})
export class NavbarComponent {
  authService = inject(AuthService);

  logout(): void {
    this.authService.logout();
  }
}
