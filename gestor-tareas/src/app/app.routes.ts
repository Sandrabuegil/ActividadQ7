import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { NuevaTarea } from './pages/nueva-tarea/nueva-tarea';

export const routes: Routes = [
    { path: 'inicio', component: Inicio },
    { path: 'nuevaTarea', component: NuevaTarea },
    { path: '**', redirectTo: 'inicio' }
];
