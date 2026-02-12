import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen flex bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900">
      <!-- Left Side - Logo & Branding -->
      <div class="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative overflow-hidden">
        <div class="relative z-10 text-center space-y-6">
          <img src="/logoRH.png" alt="RH SYSTEM" class="w-96 h-auto mx-auto drop-shadow-2xl" />
          <div class="space-y-4">
            <h1 class="text-6xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
              RH SYSTEM
            </h1>
            <div class="h-1 w-32 mx-auto bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"></div>
            <p class="text-3xl font-bold text-white drop-shadow-lg">Innovación y Creatividad</p>
            <p class="text-xl text-gray-300 font-light">Transformando ideas en realidad digital</p>
          </div>
        </div>
      </div>

      <!-- Right Side - Register Form -->
      <div class="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div class="max-w-md w-full">
          <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-indigo-500/20">
            <div class="text-center mb-8">
              <div class="inline-block p-4 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-purple-500/50">
                <i class="pi pi-user-plus text-4xl text-white"></i>
              </div>
              <h2 class="text-3xl font-bold text-white mb-2">Crear Cuenta</h2>
              <p class="text-gray-400">Regístrate para comenzar</p>
            </div>

            @if (errorMessage) {
              <div class="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-3">
                <i class="pi pi-exclamation-circle"></i>
                {{ errorMessage }}
              </div>
            }

            @if (successMessage) {
              <div class="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm flex items-center gap-3">
                <i class="pi pi-check-circle"></i>
                {{ successMessage }}
              </div>
            }

            <form (ngSubmit)="onSubmit()" class="space-y-5">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Nombre Completo</label>
                <div class="relative">
                  <i class="pi pi-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input 
                    type="text" 
                    [(ngModel)]="name" 
                    name="name"
                    required
                    class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <div class="relative">
                  <i class="pi pi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input 
                    type="email" 
                    [(ngModel)]="email" 
                    name="email"
                    required
                    class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Contraseña</label>
                <div class="relative">
                  <i class="pi pi-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input 
                    type="password" 
                    [(ngModel)]="password" 
                    name="password"
                    required
                    class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button 
                type="submit"
                class="w-full py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-purple-500/50"
              >
                Registrarse
              </button>
            </form>

            <div class="mt-6 text-center">
              <p class="text-gray-400 text-sm">
                ¿Ya tienes cuenta? 
                <a routerLink="/login" class="text-indigo-400 hover:text-indigo-300 font-medium ml-1">Inicia sesión</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  onSubmit(): void {
    if (!this.name || !this.email || !this.password) {
      this.errorMessage = 'Todos los campos son requeridos';
      return;
    }

    this.successMessage = 'Cuenta creada exitosamente. Redirigiendo...';
    this.errorMessage = '';
    
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }
}
