import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Inicio } from './pages/inicio/inicio';
import { NuevaTarea } from './pages/nueva-tarea/nueva-tarea';

@Component({
  imports: [RouterOutlet, RouterLink, Header, Inicio, NuevaTarea],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gestor-tareas');
}
