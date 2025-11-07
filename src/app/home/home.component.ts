import { Component, signal } from '@angular/core';
import { GreetingComponent } from '../components/greeting/greeting.component';
import { CounterComponent } from '../components/counter/counter.component';
import { SaludoComponent } from '../components/saludo/saludo.component';
import { ListaTareasComponent } from '../components/lista-tareas/lista-tareas.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ GreetingComponent, CounterComponent, SaludoComponent, ListaTareasComponent ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
   homeMessage = signal('Hello from Home Component!');

   keyupHandler(event: KeyboardEvent) {
    console.log(`user pressed the ${event.key} key`);
   }
}
