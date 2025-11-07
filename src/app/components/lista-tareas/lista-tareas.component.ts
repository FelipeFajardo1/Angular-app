// lista-tareas.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="width:300px; margin:auto; margin-top:20px;">
      <h3>Lista de tareas</h3>
      <ul>
        <li *ngFor="let tarea of tareas; let i = index">
          {{ tarea }}
          <button (click)="eliminarTarea(i)">❌</button>
        </li>
      </ul>
    </div>
  `
})
export class ListaTareasComponent {
  tareas = ['Estudiar Angular', 'Practicar TypeScript', 'Hacer ejercicio'];

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }
}
