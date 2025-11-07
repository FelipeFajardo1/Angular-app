import { Component } from '@angular/core';
import { TareasComponent } from "../tareas/tareas.component";
import { MayusculaPrimeraPipe } from '../../pipes/mayuscula.pipe';

@Component({
  selector: 'app-acerca',
  standalone: true,
  imports: [TareasComponent, MayusculaPrimeraPipe],
  templateUrl: './acerca.component.html',
  styleUrl: './acerca.component.scss'
})
export class AcercaComponent {

}
