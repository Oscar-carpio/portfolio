import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Enlace {
  texto: string;
  url: string;
}

interface Proyecto {
  nombre: string;
  subtitulo: string;
  descripcion: string;
  puntos: string[];
  tecnologias: string[];
  imagenes: string[];
  imagenActiva: number;
  enlaces: Enlace[];
  color: string;
  destacado?: boolean;
}

@Component({
  selector: 'app-proyectos',
  imports: [CommonModule],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
  encapsulation: ViewEncapsulation.None
})
export class Proyectos {
  proyectos: Proyecto[] = [
    {
      nombre: 'Ensayo',
      subtitulo: 'App Android + API propia desplegada',
      descripcion:
        'App para músicos y bandas: repertorio con acordes, transposición, setlists, afinador y setlists compartidas con el grupo. En el modo directo, cuando quien dirige cambia de canción, los móviles de toda la banda cambian a la vez. Funciona sin conexión y se sincroniza con mi backend.',
      puntos: [
        'Android offline-first con Room (migraciones testeadas), Hilt, Coroutines/Flow y WorkManager para sincronizar en segundo plano.',
        'Directo sincronizado en tiempo real con WebSocket (Spring + OkHttp), autenticado con JWT y con reconexión automática.',
        'API REST en Spring Boot + PostgreSQL con login JWT, migraciones Flyway y tests de integración con Testcontainers.',
        'Desplegada con Docker Compose y Caddy (HTTPS) en mi VPS: api.oscarsoria.dev. CI con GitHub Actions en los dos repos.'
      ],
      tecnologias: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt', 'Retrofit', 'WorkManager', 'Spring Boot', 'WebSocket', 'PostgreSQL', 'Docker'],
      imagenes: ['proyectos/ensayo.png'],
      imagenActiva: 0,
      enlaces: [
        { texto: 'App Android', url: 'https://github.com/Oscar-carpio/ensayo' },
        { texto: 'API Spring Boot', url: 'https://github.com/Oscar-carpio/ensayo-api' }
      ],
      color: '#4338ca',
      destacado: true
    },
    {
      nombre: 'Qtengo',
      subtitulo: 'Proyecto final de DAM',
      descripcion:
        'App Android de gestión para hogares, pymes y restauración: inventario con alertas de stock, lista de la compra, gastos e ingresos, tareas y proveedores.',
      puntos: [],
      tecnologias: ['Kotlin', 'Jetpack Compose', 'Room', 'Firebase', 'MVVM'],
      imagenes: ['app1.jpg', 'app2.jpg', 'app3.jpg'],
      imagenActiva: 0,
      enlaces: [{ texto: 'Código', url: 'https://github.com/Oscar-carpio/qtengo' }],
      color: '#4f46e5'
    },
    {
      nombre: 'Puente RFID',
      subtitulo: 'Prácticas en Pegasus Medical Iberia',
      descripcion:
        'Microservicio en Python que conecta lectores RFID Impinj R700 con un backend Laravel mediante webhooks. Pasé la arquitectura de un lector a varios y creé un simulador para probar sin hardware.',
      puntos: [],
      tecnologias: ['Python', 'Flask', 'REST', 'Webhooks', 'Tkinter'],
      imagenes: [],
      imagenActiva: 0,
      enlaces: [],
      color: '#0f766e'
    },
    {
      nombre: 'Asteroids 3D',
      subtitulo: 'Proyecto académico',
      descripcion:
        'Juego en Unity con dificultad progresiva, escudo con cargas limitadas, vidas con reaparición, colisiones por triggers y efectos de partículas.',
      puntos: [],
      tecnologias: ['Unity', 'C#'],
      imagenes: ['juego1.jpg'],
      imagenActiva: 0,
      enlaces: [],
      color: '#7c3aed'
    }
  ];

  cambiarImagen(proyecto: Proyecto, direccion: number) {
    const total = proyecto.imagenes.length;
    proyecto.imagenActiva = (proyecto.imagenActiva + direccion + total) % total;
  }
}
