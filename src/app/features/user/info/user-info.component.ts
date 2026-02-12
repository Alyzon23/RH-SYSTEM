import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-info',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8 max-w-7xl mx-auto">
      <!-- Header con Logo -->
      <div class="text-center mb-12">
        <h1 class="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
          RH SYSTEM
        </h1>
        <p class="text-gray-400 text-lg">Soluciones Tecnológicas Innovadoras</p>
      </div>

      <!-- Perfil Principal -->
      <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-indigo-500/20 shadow-2xl shadow-purple-500/10 mb-8">
        <div class="flex flex-col md:flex-row items-center gap-8">
          <!-- Foto de Perfil -->
          <div class="relative">
            <div class="w-48 h-48 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-1 shadow-lg shadow-purple-500/50">
              <div class="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center overflow-hidden">
                <!-- Placeholder para la foto - Reemplazar con tu imagen -->
                <div class="text-6xl font-bold text-white">RH</div>
                <!-- <img src="ruta/a/tu/foto.jpg" alt="Raúl Hidalgo" class="w-full h-full object-cover" /> -->
              </div>
            </div>
            <div class="absolute -bottom-3 -right-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl px-4 py-2 shadow-lg">
              <span class="text-white font-semibold text-sm">CEO & Founder</span>
            </div>
          </div>

          <!-- Información Personal -->
          <div class="flex-1 text-center md:text-left">
            <h2 class="text-4xl font-bold text-white mb-2">
              Raúl Jesús Hidalgo Jaramillo
            </h2>
            <p class="text-xl text-indigo-400 mb-4">Ingeniero Full Stack en Desarrollo de Software</p>
            <p class="text-gray-300 leading-relaxed mb-4">
              Fundador de <strong class="text-purple-400">RH SYSTEM</strong>, empresa dedicada al desarrollo 
              de soluciones tecnológicas innovadoras. Especializado en crear aplicaciones móviles, 
              sistemas web y experiencias digitales de alta calidad.
            </p>
            
            <!-- Redes Sociales -->
            <div class="flex gap-3 justify-center md:justify-start">
              <a href="mailto:raul@rhsystem.com" class="p-3 bg-slate-700/50 hover:bg-indigo-600 rounded-xl transition-all group">
                <i class="pi pi-envelope text-gray-300 group-hover:text-white"></i>
              </a>
              <a href="https://github.com" target="_blank" class="p-3 bg-slate-700/50 hover:bg-indigo-600 rounded-xl transition-all group">
                <i class="pi pi-github text-gray-300 group-hover:text-white"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" class="p-3 bg-slate-700/50 hover:bg-indigo-600 rounded-xl transition-all group">
                <i class="pi pi-linkedin text-gray-300 group-hover:text-white"></i>
              </a>
              <a href="https://twitter.com" target="_blank" class="p-3 bg-slate-700/50 hover:bg-indigo-600 rounded-xl transition-all group">
                <i class="pi pi-twitter text-gray-300 group-hover:text-white"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Formación Académica -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <!-- Educación 1 -->
        <div class="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-indigo-500/20 hover:border-indigo-500/40 transition-all group">
          <div class="flex items-start gap-4">
            <div class="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
              <i class="pi pi-graduation-cap text-2xl text-white"></i>
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-bold text-white mb-2">Tecnólogo en Desarrollo de Software</h3>
              <p class="text-indigo-400 font-semibold mb-2">Instituto Tecnológico Superior Patrimonio Yavirac</p>
              <p class="text-gray-400 text-sm">Formación técnica especializada en desarrollo de aplicaciones y sistemas informáticos.</p>
            </div>
          </div>
        </div>

        <!-- Educación 2 -->
        <div class="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all group">
          <div class="flex items-start gap-4">
            <div class="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
              <i class="pi pi-book text-2xl text-white"></i>
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-bold text-white mb-2">Ingeniero de Software</h3>
              <p class="text-purple-400 font-semibold mb-2">Universidad Iberoamericana del Ecuador (UNIBE)</p>
              <p class="text-gray-400 text-sm">Título profesional en ingeniería de software con enfoque en arquitectura y desarrollo de sistemas.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Especialidades -->
      <div class="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-indigo-500/20 mb-8">
        <h3 class="text-2xl font-bold text-white mb-6 text-center">Áreas de Especialización</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Especialidad 1 -->
          <div class="text-center group">
            <div class="inline-block p-4 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
              <i class="pi pi-mobile text-4xl text-white"></i>
            </div>
            <h4 class="text-lg font-bold text-white mb-2">Desarrollo Móvil</h4>
            <p class="text-gray-400 text-sm">Aplicaciones nativas y multiplataforma para iOS y Android</p>
          </div>

          <!-- Especialidad 2 -->
          <div class="text-center group">
            <div class="inline-block p-4 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-4 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform">
              <i class="pi pi-globe text-4xl text-white"></i>
            </div>
            <h4 class="text-lg font-bold text-white mb-2">Desarrollo Web</h4>
            <p class="text-gray-400 text-sm">Sistemas web modernos, responsivos y escalables</p>
          </div>

          <!-- Especialidad 3 -->
          <div class="text-center group">
            <div class="inline-block p-4 bg-gradient-to-br from-pink-600 to-red-600 rounded-2xl mb-4 shadow-lg shadow-pink-500/30 group-hover:scale-110 transition-transform">
              <i class="pi pi-star text-4xl text-white"></i>
            </div>
            <h4 class="text-lg font-bold text-white mb-2">Desarrollo de Juegos</h4>
            <p class="text-gray-400 text-sm">Experiencias interactivas y entretenimiento digital</p>
          </div>
        </div>
      </div>

      <!-- Tecnologías -->
      <div class="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-indigo-500/20">
        <h3 class="text-2xl font-bold text-white mb-6 text-center">Stack Tecnológico</h3>
        <div class="flex flex-wrap gap-3 justify-center">
          <span class="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg">Angular</span>
          <span class="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg">React</span>
          <span class="px-4 py-2 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-xl font-semibold shadow-lg">Node.js</span>
          <span class="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg">TypeScript</span>
          <span class="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold shadow-lg">MongoDB</span>
          <span class="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg">PostgreSQL</span>
          <span class="px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-semibold shadow-lg">Firebase</span>
          <span class="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg">Flutter</span>
          <span class="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg">Ionic</span>
          <span class="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg">Unity</span>
        </div>
      </div>
    </div>
  `
})
export class UserInfoComponent {}
