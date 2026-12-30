import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';

@Component({
  imports: [MatTableModule],
  selector: 'app-tabla-tareas',
  styleUrl: './tabla-tareas.css',
  templateUrl: './tabla-tareas.html',
})
export class TablaTareas {
  datos = [{tarea: 'tarea1', fechaIni: '25-01-2027', fechaFin: '26-01-2027', prioridad: 'alta', estado: 'pendiente', descripcion: 'blablablabla'},
    {tarea: 'tareaa', fechaIni: '16-02-2027', fechaFin: '20-02-2027', prioridad: 'media', estado: 'proceso', descripcion: 'ajajajajajajaj'},
    {tarea: 'tarea3', fechaIni: '30-05-2027', fechaFin: '26-06-2027', prioridad: 'baja', estado: 'finalizado', descripcion: 'olelelelelel'}
  ]
  columnsToDisplay = ['tarea', 'fechaIni', 'fechaFin', 'prioridad', 'estado', 'descripcion'];
}
