import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { ProjectType } from '../../core/models/project.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen pt-20">
      <!-- Hero Section -->
      <section class="relative py-20 px-4 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-gothic-purple/20 to-transparent"></div>
        <div class="container mx-auto relative z-10">
          <div class="max-w-4xl mx-auto text-center">
            <h1 class="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gothic-accent via-purple-400 to-gothic-accent-light bg-clip-text text-transparent animate-pulse">
              Desarrollador Full Stack
            </h1>
            <p class="text-xl md:text-2xl text-gray-300 mb-8">
              Creando experiencias digitales únicas con código y creatividad
            </p>
            <div class="flex gap-4 justify-center">
              <a href="#projects" class="px-8 py-3 bg-gradient-to-r from-gothic-accent to-gothic-accent-light hover:from-gothic-accent-light hover:to-gothic-accent text-white font-semibold rounded-lg transition-all transform hover:scale-105">
                Ver Proyectos
              </a>
              <a href="#contact" class="px-8 py-3 bg-gothic-purple/20 hover:bg-gothic-purple/30 text-gothic-accent border border-gothic-accent/50 font-semibold rounded-lg transition-all">
                Contacto
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="py-20 px-4">
        <div class="container mx-auto">
          <h2 class="text-4xl font-bold text-center mb-12 text-white">Mis Proyectos</h2>
          
          <!-- Apps -->
          <div class="mb-16">
            <h3 class="text-2xl font-semibold mb-6 text-gothic-accent flex items-center gap-2">
              <i class="pi pi-mobile"></i> Aplicaciones Móviles
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (project of getAppProjects(); track project.id) {
                <div class="group bg-gothic-purple/10 backdrop-blur-lg rounded-xl overflow-hidden border border-gothic-purple/30 hover:border-gothic-accent/50 transition-all hover:transform hover:scale-105">
                  <div class="relative h-48 overflow-hidden">
                    <img [src]="project.imageUrl" [alt]="project.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div class="absolute inset-0 bg-gradient-to-t from-gothic-dark to-transparent opacity-60"></div>
                  </div>
                  <div class="p-6">
                    <h4 class="text-xl font-bold text-white mb-2">{{ project.title }}</h4>
                    <p class="text-gray-400 mb-4">{{ project.description }}</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                      @for (tech of project.technologies; track tech) {
                        <span class="px-3 py-1 bg-gothic-accent/20 text-gothic-accent-light text-xs rounded-full">{{ tech }}</span>
                      }
                    </div>
                    @if (project.apkUrl) {
                      <a [href]="project.apkUrl" target="_blank" class="inline-flex items-center gap-2 text-gothic-accent hover:text-gothic-accent-light transition-colors">
                        <i class="pi pi-download"></i> Descargar APK
                      </a>
                    }
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Websites -->
          <div class="mb-16">
            <h3 class="text-2xl font-semibold mb-6 text-gothic-accent flex items-center gap-2">
              <i class="pi pi-globe"></i> Páginas Web
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (project of getWebProjects(); track project.id) {
                <div class="group bg-gothic-purple/10 backdrop-blur-lg rounded-xl overflow-hidden border border-gothic-purple/30 hover:border-gothic-accent/50 transition-all hover:transform hover:scale-105">
                  <div class="relative h-48 overflow-hidden">
                    <img [src]="project.imageUrl" [alt]="project.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div class="absolute inset-0 bg-gradient-to-t from-gothic-dark to-transparent opacity-60"></div>
                  </div>
                  <div class="p-6">
                    <h4 class="text-xl font-bold text-white mb-2">{{ project.title }}</h4>
                    <p class="text-gray-400 mb-4">{{ project.description }}</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                      @for (tech of project.technologies; track tech) {
                        <span class="px-3 py-1 bg-gothic-accent/20 text-gothic-accent-light text-xs rounded-full">{{ tech }}</span>
                      }
                    </div>
                    @if (project.link) {
                      <a [href]="project.link" target="_blank" class="inline-flex items-center gap-2 text-gothic-accent hover:text-gothic-accent-light transition-colors">
                        <i class="pi pi-external-link"></i> Ver Sitio
                      </a>
                    }
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Games -->
          <div>
            <h3 class="text-2xl font-semibold mb-6 text-gothic-accent flex items-center gap-2">
              <i class="pi pi-star"></i> Juegos
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (project of getGameProjects(); track project.id) {
                <div class="group bg-gothic-purple/10 backdrop-blur-lg rounded-xl overflow-hidden border border-gothic-purple/30 hover:border-gothic-accent/50 transition-all hover:transform hover:scale-105">
                  <div class="relative h-48 overflow-hidden">
                    <img [src]="project.imageUrl" [alt]="project.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div class="absolute inset-0 bg-gradient-to-t from-gothic-dark to-transparent opacity-60"></div>
                  </div>
                  <div class="p-6">
                    <h4 class="text-xl font-bold text-white mb-2">{{ project.title }}</h4>
                    <p class="text-gray-400 mb-4">{{ project.description }}</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                      @for (tech of project.technologies; track tech) {
                        <span class="px-3 py-1 bg-gothic-accent/20 text-gothic-accent-light text-xs rounded-full">{{ tech }}</span>
                      }
                    </div>
                    @if (project.link) {
                      <a [href]="project.link" target="_blank" class="inline-flex items-center gap-2 text-gothic-accent hover:text-gothic-accent-light transition-colors">
                        <i class="pi pi-play"></i> Jugar
                      </a>
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="py-20 px-4 bg-gothic-purple/5">
        <div class="container mx-auto max-w-2xl text-center">
          <h2 class="text-4xl font-bold mb-6 text-white">Contacto</h2>
          <p class="text-gray-300 mb-8">¿Tienes un proyecto en mente? ¡Hablemos!</p>
          <div class="flex gap-6 justify-center">
            <a href="mailto:contact@example.com" class="flex items-center gap-2 px-6 py-3 bg-gothic-accent/20 hover:bg-gothic-accent/30 text-gothic-accent rounded-lg transition-colors">
              <i class="pi pi-envelope"></i> Email
            </a>
            <a href="https://github.com" target="_blank" class="flex items-center gap-2 px-6 py-3 bg-gothic-accent/20 hover:bg-gothic-accent/30 text-gothic-accent rounded-lg transition-colors">
              <i class="pi pi-github"></i> GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" class="flex items-center gap-2 px-6 py-3 bg-gothic-accent/20 hover:bg-gothic-accent/30 text-gothic-accent rounded-lg transition-colors">
              <i class="pi pi-linkedin"></i> LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  `
})
export class HomeComponent {
  private projectService = inject(ProjectService);

  getAppProjects() {
    return this.projectService.getProjectsByType(ProjectType.APP);
  }

  getWebProjects() {
    return this.projectService.getProjectsByType(ProjectType.WEBSITE);
  }

  getGameProjects() {
    return this.projectService.getProjectsByType(ProjectType.GAME);
  }
}
