import { Component } from '@angular/core';
import { Calendario } from '../../components/calendario/calendario';
import { TablaTareas } from '../../components/tabla-tareas/tabla-tareas';
import { TarjetaTarea } from '../../components/tarjeta-tarea/tarjeta-tarea';

@Component({
  imports: [Calendario, TablaTareas, TarjetaTarea],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {}
