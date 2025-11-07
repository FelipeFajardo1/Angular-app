// tareas.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TareasService {
  private tareas = [
    { id: 1, nombre: 'Estudiar Angular' },
    { id: 2, nombre: 'Hacer ejercicios' },
    { id: 3, nombre: 'Leer documentación' }
  ];

  obtenerTareas() {
    return this.tareas;
  }
}
