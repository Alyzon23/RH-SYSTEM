import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8">
      <h1 class="text-4xl font-bold text-white mb-8">Dashboard</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Total Visitas -->
        <div class="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-6 border border-indigo-500/30">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-indigo-500/30 rounded-xl flex items-center justify-center">
              <i class="pi pi-eye text-indigo-400 text-2xl"></i>
            </div>
            <span class="text-xs text-gray-400 bg-indigo-500/20 px-3 py-1 rounded-full">Total</span>
          </div>
          <h3 class="text-3xl font-bold text-white mb-1">{{ stats().totalVisits }}</h3>
          <p class="text-gray-400 text-sm">Visitas Totales</p>
        </div>

        <!-- Visitas Hoy -->
        <div class="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/30">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-purple-500/30 rounded-xl flex items-center justify-center">
              <i class="pi pi-calendar text-purple-400 text-2xl"></i>
            </div>
            <span class="text-xs text-gray-400 bg-purple-500/20 px-3 py-1 rounded-full">Hoy</span>
          </div>
          <h3 class="text-3xl font-bold text-white mb-1">{{ stats().todayVisits }}</h3>
          <p class="text-gray-400 text-sm">Visitas de Hoy</p>
        </div>

        <!-- Total Proyectos -->
        <div class="bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-lg rounded-2xl p-6 border border-pink-500/30">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-pink-500/30 rounded-xl flex items-center justify-center">
              <i class="pi pi-folder text-pink-400 text-2xl"></i>
            </div>
            <span class="text-xs text-gray-400 bg-pink-500/20 px-3 py-1 rounded-full">Total</span>
          </div>
          <h3 class="text-3xl font-bold text-white mb-1">{{ stats().totalProjects }}</h3>
          <p class="text-gray-400 text-sm">Proyectos Totales</p>
        </div>

        <!-- Colaboradores -->
        <div class="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/30">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-cyan-500/30 rounded-xl flex items-center justify-center">
              <i class="pi pi-users text-cyan-400 text-2xl"></i>
            </div>
            <span class="text-xs text-gray-400 bg-cyan-500/20 px-3 py-1 rounded-full">Activos</span>
          </div>
          <h3 class="text-3xl font-bold text-white mb-1">{{ stats().totalCollaborators }}</h3>
          <p class="text-gray-400 text-sm">Colaboradores</p>
        </div>
      </div>

      <!-- Visitas Recientes -->
      <div class="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-indigo-500/20">
        <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <i class="pi pi-chart-line text-indigo-400"></i>
          Visitas Recientes
        </h2>
        <div class="space-y-3">
          @for (visit of recentVisits(); track visit.id) {
            <div class="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-all">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                  <i class="pi pi-user text-indigo-400"></i>
                </div>
                <div>
                  <p class="text-white font-medium">{{ visit.page }}</p>
                  <p class="text-gray-400 text-sm">{{ visit.location }}</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-gray-300 text-sm">{{ visit.time }}</p>
                <p class="text-gray-500 text-xs">{{ visit.date }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  stats = signal({
    totalVisits: 1247,
    todayVisits: 42,
    totalProjects: 15,
    totalCollaborators: 8
  });

  recentVisits = signal([
    { id: 1, page: 'Información', location: 'Quito, Ecuador', time: '10:30 AM', date: 'Hoy' },
    { id: 2, page: 'Apps', location: 'Guayaquil, Ecuador', time: '10:15 AM', date: 'Hoy' },
    { id: 3, page: 'Páginas Web', location: 'Cuenca, Ecuador', time: '09:45 AM', date: 'Hoy' },
    { id: 4, page: 'Juegos', location: 'Ambato, Ecuador', time: '09:20 AM', date: 'Hoy' },
    { id: 5, page: 'Información', location: 'Loja, Ecuador', time: '08:55 AM', date: 'Hoy' }
  ]);

  ngOnInit() {
    setInterval(() => {
      this.stats.update(s => ({
        ...s,
        totalVisits: s.totalVisits + 1,
        todayVisits: s.todayVisits + 1
      }));
    }, 30000);
  }
}
