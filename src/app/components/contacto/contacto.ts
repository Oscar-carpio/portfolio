import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  readonly email = 'oscar680557@gmail.com';
  readonly anio = new Date().getFullYear();
}
