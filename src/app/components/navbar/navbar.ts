import { Component, HostListener, signal, effect, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  encapsulation: ViewEncapsulation.None
})
export class Navbar {
  menuAbierto = signal(false);
  scrolled = signal(false);
  darkMode = signal(false);
  seccionActiva = signal('inicio');

  secciones = ['inicio', 'sobre-mi', 'stack', 'proyectos', 'trayectoria', 'contacto'];

  private scrollBloqueado = false;

  constructor() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      this.darkMode.set(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    effect(() => {
      const dark = this.darkMode();
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
    if (this.scrollBloqueado) return;

    for (const id of [...this.secciones].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) {
        this.seccionActiva.set(id);
        break;
      }
    }
  }

  toggleMenu() {
    this.menuAbierto.set(!this.menuAbierto());
  }

  cerrarMenu() {
    this.menuAbierto.set(false);
  }

  toggleTheme() {
    this.darkMode.set(!this.darkMode());
  }

  navegarA(seccion: string) {
    this.scrollBloqueado = true;
    this.seccionActiva.set(seccion);
    this.cerrarMenu();
    setTimeout(() => {
      this.scrollBloqueado = false;
    }, 800);
  }
}