import { Routes } from '@angular/router';
import { AcercaComponent } from './components/acerca/acerca.component';
import { InicioComponent } from './components/inicio/inicio.component';

export const routes: Routes = [
   {
      path: '',
      pathMatch: 'full',
      loadComponent: () => {
         return import('./home/home.component').then((m) => m.HomeComponent);
      }
   },
   {
      path: 'todos',
      loadComponent: () => {
         return import('./todos/todos.component').then((m) => m.TodosComponent);
      }
   },
   { path: 'inicio', component: InicioComponent },
   { path: 'acerca', component: AcercaComponent },

];
