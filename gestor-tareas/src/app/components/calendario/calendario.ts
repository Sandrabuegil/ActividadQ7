import { Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  imports: [MatDatepickerModule, MatCardModule],
  selector: 'app-calendario',
  styleUrl: './calendario.css',
  templateUrl: './calendario.html',
})
export class Calendario {
  fechaSeleccionada = signal<Date | null>(new Date());
}
