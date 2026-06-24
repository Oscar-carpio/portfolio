import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trayectoria',
  imports: [CommonModule],
  templateUrl: './trayectoria.html',
  styleUrl: './trayectoria.css',
  encapsulation: ViewEncapsulation.None
})
export class Trayectoria {
  formacion = [
    {
      titulo: 'Técnico Superior en DAM',
      centro: 'Instituto FOC',
      lugar: 'Madrid',
      periodo: '2024 — 2026',
      descripcion: 'Desarrollo de Aplicaciones Multiplataforma. Especialización en backend con Python/FastAPI, Android con Kotlin y Java.'
    },
    {
      titulo: 'Técnico Superior en ASIR',
      centro: 'Instituto San Juan de la Cruz',
      lugar: 'Murcia',
      periodo: 'Años anteriores',
      descripcion: 'Administración de Sistemas Informáticos en Red. Linux, Windows Server, Active Directory y virtualización.'
    }
  ];

  experiencia = [
    {
      puesto: 'Desarrollador Python — Prácticas',
      empresa: 'Pegasus Medical Iberia',
      periodo: 'Feb 2026 — May 2026',
      descripcion: 'Desarrollo de API RFID Bridge, microservicio FastAPI para gestión multi-reader de lectores Impinj R700. Refactorización de arquitectura single-reader a multi-reader.',
      tecnologias: ['Python', 'FastAPI', 'RFID', 'Docker', 'Laravel']
    },
    {
      puesto: 'Administrativo y Gestor de Plataformas',
      empresa: 'NalandaGlobal y otras empresas',
      periodo: 'Entre ASIR y DAM',
      descripcion: 'Gestión administrativa con ERPs Sage 200 y Odoo. Manejo de plataformas CAE/PRL, coordinación de documentación y gestión de proveedores.',
      tecnologias: ['Sage 200', 'Odoo', 'CAE/PRL', 'ERP']
    }
  ];
}