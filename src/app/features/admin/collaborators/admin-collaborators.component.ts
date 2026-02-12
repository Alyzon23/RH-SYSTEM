import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Collaborator {
  name: string;
  email: string;
  role?: string;
}

@Component({
  selector: 'app-admin-collaborators',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-4xl font-bold text-white">Gestión de Colaboradores</h1>
        <button (click)="openForm()" class="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/30 transition-all transform hover:scale-105">
          <i class="pi pi-plus mr-2"></i>Nuevo Colaborador
        </button>
      </div>

      @if (showForm()) {
        <div class="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-indigo-500/20 mb-8 shadow-xl">
          <h3 class="text-2xl font-bold text-white mb-6">{{ editingIndex() !== null ? 'Editar' : 'Agregar' }} Colaborador</h3>
          <form (ngSubmit)="saveCollaborator()" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Nombre Completo</label>
                <div class="relative">
                  <i class="pi pi-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input 
                    [(ngModel)]="form.name" 
                    name="name" 
                    required 
                    class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" 
                    placeholder="Nombre del colaborador"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <div class="relative">
                  <i class="pi pi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  <input 
                    [(ngModel)]="form.email" 
                    name="email" 
                    type="email" 
                    required 
                    class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" 
                    placeholder="email@ejemplo.com"
                  />
                </div>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Rol</label>
              <div class="relative">
                <i class="pi pi-briefcase absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                <input 
                  [(ngModel)]="form.role" 
                  name="role" 
                  class="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all" 
                  placeholder="Desarrollador, Diseñador, etc."
                />
              </div>
            </div>
            <div class="flex gap-4">
              <button type="submit" class="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105">
                <i class="pi pi-check mr-2"></i>{{ editingIndex() !== null ? 'Actualizar' : 'Guardar' }}
              </button>
              <button type="button" (click)="cancelForm()" class="px-8 py-3 bg-slate-700/50 hover:bg-slate-700 text-gray-300 rounded-xl font-semibold transition-all">
                <i class="pi pi-times mr-2"></i>Cancelar
              </button>
            </div>
          </form>
        </div>
      }

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (collab of collaborators(); track collab.email; let i = $index) {
          <div class="group bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20">
            <div class="p-6">
              <div class="flex items-center gap-4 mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {{ collab.name.charAt(0).toUpperCase() }}
                </div>
                <div class="flex-1">
                  <h3 class="text-white font-bold text-lg">{{ collab.name }}</h3>
                  <p class="text-gray-400 text-sm flex items-center gap-1">
                    <i class="pi pi-envelope text-xs"></i>
                    {{ collab.email }}
                  </p>
                  @if (collab.role) {
                    <p class="text-indigo-400 text-sm mt-1 flex items-center gap-1">
                      <i class="pi pi-briefcase text-xs"></i>
                      {{ collab.role }}
                    </p>
                  }
                </div>
              </div>
              <div class="flex gap-2">
                <button 
                  (click)="editCollaborator(i)" 
                  class="flex-1 px-4 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-400 rounded-xl transition-all font-medium border border-indigo-500/30">
                  <i class="pi pi-pencil mr-2"></i>Editar
                </button>
                <button 
                  (click)="removeCollaborator(i)" 
                  class="flex-1 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all font-medium border border-red-500/30">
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
export class AdminCollaboratorsComponent {
  showForm = signal(false);
  editingIndex = signal<number | null>(null);
  form: Collaborator = { name: '', email: '', role: '' };
  collaborators = signal<Collaborator[]>([
    { name: 'Juan Pérez', email: 'juan@example.com', role: 'Desarrollador Frontend' },
    { name: 'María García', email: 'maria@example.com', role: 'Diseñadora UX/UI' }
  ]);

  openForm(): void {
    this.form = { name: '', email: '', role: '' };
    this.editingIndex.set(null);
    this.showForm.set(true);
  }

  editCollaborator(index: number): void {
    const collab = this.collaborators()[index];
    this.form = { ...collab };
    this.editingIndex.set(index);
    this.showForm.set(true);
  }

  saveCollaborator(): void {
    if (this.editingIndex() !== null) {
      this.collaborators.update(collabs => {
        const updated = [...collabs];
        updated[this.editingIndex()!] = { ...this.form };
        return updated;
      });
    } else {
      this.collaborators.update(c => [...c, { ...this.form }]);
    }
    this.cancelForm();
  }

  removeCollaborator(index: number): void {
    if (confirm('¿Estás seguro de eliminar este colaborador?')) {
      this.collaborators.update(c => c.filter((_, i) => i !== index));
    }
  }

  cancelForm(): void {
    this.form = { name: '', email: '', role: '' };
    this.editingIndex.set(null);
    this.showForm.set(false);
  }
}
