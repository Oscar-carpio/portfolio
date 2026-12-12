import { Component } from '@angular/core';

@Component({
  selector: 'app-stack',
  imports: [],
  templateUrl: './stack.html',
  styleUrl: './stack.css',
})
export class Stack {
  grupos = [
    { titulo: 'Android', items: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt', 'Coroutines y Flow', 'Retrofit', 'WorkManager', 'Firebase'] },
    { titulo: 'Backend', items: ['Java 21', 'Spring Boot', 'Spring Security + JWT', 'REST', 'WebSocket', 'Python', 'Flask'] },
    { titulo: 'Datos', items: ['PostgreSQL', 'Flyway', 'MySQL', 'SQLite'] },
    { titulo: 'DevOps y sistemas', items: ['Docker', 'Docker Compose', 'Caddy', 'Linux (Ubuntu)', 'GitHub Actions', 'Windows Server'] },
    { titulo: 'Calidad', items: ['JUnit', 'Testcontainers', 'ktlint', 'Kover'] },
    { titulo: 'También', items: ['Angular', 'C# y Unity', 'Git y GitHub', 'Kanban'] }
  ];
}
