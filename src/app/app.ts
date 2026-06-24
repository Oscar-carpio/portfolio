import { Component, ViewEncapsulation } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { SobreMi } from './components/sobre-mi/sobre-mi';
import { Stack } from './components/stack/stack';
import { Proyectos } from './components/proyectos/proyectos';
import { Trayectoria } from './components/trayectoria/trayectoria';
import { Contacto } from './components/contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    SobreMi,
    Stack,
    Proyectos,
    Trayectoria,
    Contacto
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None
})
export class App {}