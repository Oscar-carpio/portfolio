import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-proyectos',
  imports: [CommonModule],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
  encapsulation: ViewEncapsulation.None
})
export class Proyectos {
  proyectos = [
    {
      nombre: 'Qtengo',
      descripcion: 'Aplicación Android de gestión para hogares, pymes y restauración. Incluye control de inventario, lista de la compra, gastos, tareas y recordatorios.',
      tecnologias: ['Kotlin', 'Jetpack Compose', 'Firebase', 'MVVM', 'Android'],
      imagenes: ['app1.jpg', 'app2.jpg', 'app3.jpg'],
      imagenActiva: 0,
      github: '',
      color: '#4f46e5'
    },
    {
      nombre: 'API RFID Bridge',
      descripcion: 'Microservicio Python para gestión multi-reader de lectores RFID Impinj R700. Desarrollado durante las prácticas en Pegasus Medical Iberia.',
      tecnologias: ['Python', 'FastAPI', 'Impinj R700', 'Docker', 'RFID'],
      imagenes: [],
      imagenActiva: 0,
      github: '',
      color: '#0f766e'
    },
    {
      nombre: 'Asteroides Game',
      descripcion: 'Juego desarrollado en Unity con dificultad progresiva, sistema de escudo con 3 cargas, vidas, wrap de pantalla y efectos de sonido y partículas.',
      tecnologias: ['Unity', 'C#', 'Physics', 'SceneManager', 'Particle System'],
      imagenes: ['juego1.jpg'],
      imagenActiva: 0,
      github: '',
      color: '#7c3aed'
    }
  ];

  cambiarImagen(proyecto: any, direccion: number) {
    const total = proyecto.imagenes.length;
    proyecto.imagenActiva = (proyecto.imagenActiva + direccion + total) % total;
  }
}