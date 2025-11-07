// tareas.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TareasService } from '../../services/tareas.service';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Mis tareas</h3>
    <ul>
      <li *ngFor="let tarea of tareas">{{ tarea.nombre }}</li>
    </ul>
  `
})
export class TareasComponent {
  tareasService = inject(TareasService);
  tareas = this.tareasService.obtenerTareas();
}
