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
      descripcion: 'Desarrollo de Aplicaciones Multiplataforma: Java, Kotlin y Android, bases de datos, Python y desarrollo de juegos con Unity.'
    },
    {
      titulo: 'Técnico Superior en ASIR',
      centro: 'IES San Juan de la Cruz',
      lugar: '',
      periodo: '2016 — 2018',
      descripcion: 'Administración de Sistemas Informáticos en Red: Linux, Windows Server, Active Directory, redes TCP/IP, virtualización y seguridad.'
    },
    {
      titulo: 'Técnico Superior en Administración y Finanzas',
      centro: 'IES Ribera de los Molinos',
      lugar: '',
      periodo: '2013 — 2015',
      descripcion: 'Gestión administrativa, contable y de recursos humanos.'
    }
  ];

  experiencia = [
    {
      puesto: 'Prácticas de desarrollo de software (FCT)',
      empresa: 'Pegasus Medical Iberia · Madrid',
      periodo: 'Feb 2026 — May 2026',
      descripcion: 'Microservicio en Python que integra lectores RFID Impinj R700 con un backend Laravel por webhooks. Cliente REST del lector, paso de un lector a varios y simulador para probar sin hardware. Trabajo con tablero Kanban.',
      tecnologias: ['Python', 'Flask', 'REST', 'Laravel', 'Tkinter']
    },
    {
      puesto: 'Administración y gestión documental CAE',
      empresa: 'Foreto Construcciones',
      periodo: 'May 2023 — Feb 2026',
      descripcion: 'Gestión de plataformas CAE (Metacontratas, E-Coordina, Nalanda) y del ERP Ekon; documentación y personal de subcontratas.',
      tecnologias: ['CAE/PRL', 'ERP Ekon']
    },
    {
      puesto: 'Gestión documental CAE',
      empresa: 'Nalanda Global',
      periodo: 'Feb 2019 — Dic 2022',
      descripcion: 'Administración de la plataforma CAE y del ERP Odoo. Colaboré con el equipo de desarrollo probando las actualizaciones de la plataforma.',
      tecnologias: ['CAE/PRL', 'Odoo', 'Testing']
    }
  ];
}
