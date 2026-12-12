# Portfolio · oscarsoria.dev

Mi portfolio personal: proyectos, stack, trayectoria y CV descargable.
En producción en **https://oscarsoria.dev**.

**Stack:** Angular 21 (componentes standalone, signals, control flow `@for`/`@if`) · CSS propio con tema claro/oscuro · servido como web estática por Caddy en mi VPS.

## Desarrollo

```bash
npm ci
npx ng serve      # http://localhost:4200
npx ng test       # tests (Vitest)
npx ng build      # compila en dist/portfolio/browser
```

## Publicar en el servidor

En el VPS, dentro de la carpeta clonada:

```bash
./deploy/publicar.sh
```

Compila con Node en Docker y copia la web a `~/web/portfolio`, la carpeta que Caddy sirve en el dominio raíz.

## Dónde cambiar el contenido

| Qué | Archivo |
|---|---|
| Proyectos | `src/app/components/proyectos/proyectos.ts` |
| Formación y experiencia | `src/app/components/trayectoria/trayectoria.ts` |
| Stack | `src/app/components/stack/stack.ts` |
| CV en PDF | `public/cv/CV_Oscar_Soria.pdf` |
