import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  encapsulation: ViewEncapsulation.None
})
export class Hero {
  codeLines = [
    { parts: [{ text: 'from', cls: 'c-purple' }, { text: ' fastapi ' }, { text: 'import', cls: 'c-purple' }, { text: ' FastAPI' }] },
    { parts: [{ text: 'from', cls: 'c-purple' }, { text: ' routers ' }, { text: 'import', cls: 'c-purple' }, { text: ' rfid' }] },
    { parts: [{ text: '' }] },
    { parts: [{ text: 'app = ' }, { text: 'FastAPI', cls: 'c-blue' }, { text: '()' }] },
    { parts: [{ text: 'app.' }, { text: 'include_router', cls: 'c-green' }, { text: '(rfid.router)' }] },
    { parts: [{ text: '' }] },
    { parts: [{ text: '@app.get', cls: 'c-gray' }, { text: '(' }, { text: '"/health"', cls: 'c-amber' }, { text: ')' }] },
    { parts: [{ text: 'async def', cls: 'c-purple' }, { text: ' ' }, { text: 'health', cls: 'c-blue' }, { text: '():' }] },
    { parts: [{ text: '  return ' }, { text: '{"status": "ok"}', cls: 'c-amber' }] },
  ];
}