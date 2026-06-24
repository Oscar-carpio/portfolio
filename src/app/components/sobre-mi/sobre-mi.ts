import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-sobre-mi',
  imports: [],
  templateUrl: './sobre-mi.html',
  styleUrl: './sobre-mi.css',
  encapsulation: ViewEncapsulation.None
})
export class SobreMi {
  habilidades = [
    { icono: '🤝', titulo: 'Trabajo en equipo', descripcion: 'Experiencia colaborando en entornos profesionales y proyectos de desarrollo en grupo.' },
    { icono: '🔍', titulo: 'Resolución de problemas', descripcion: 'Capacidad para analizar situaciones y encontrar soluciones eficientes bajo presión.' },
    { icono: '💼', titulo: 'Responsabilidad', descripcion: 'Compromiso con las tareas y plazos adquirido durante años de experiencia laboral.' },
    { icono: '⚡', titulo: 'Trabajo bajo presión', descripcion: 'Adaptación a entornos dinámicos y gestión eficaz de múltiples tareas simultáneas.' },
  ];
}