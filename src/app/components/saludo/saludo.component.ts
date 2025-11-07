// saludo.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-saludo',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="text-align:center; margin-top: 20px;">
      <input [(ngModel)]="nombre" placeholder="Escribe tu nombre" />
      <p>Hola {{ nombre }}</p>
    </div>
  `
})
export class SaludoComponent {
  nombre: string = '';
}
