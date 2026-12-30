import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Inicio } from '../../pages/inicio/inicio';
import { NuevaTarea } from '../../pages/nueva-tarea/nueva-tarea';

@Component({
  imports: [RouterLink, Inicio, NuevaTarea, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
