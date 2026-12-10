# CLAUDE.md — Tallar Taller Web

Sitio de portafolio de un taller de arquitectura (Guadalajara, MX) + portal admin para que el dueño publique proyectos y noticias sin programador. Diseño minimalista, mucha imagen, poco JavaScript.

## Cómo trabajamos

- **Idioma**: responde en español. Código, identificadores, nombres de archivos y commits en inglés. Textos del sitio en ES/EN.
- **Al iniciar** una conversación: usa `/retomar` (lee solo este archivo, `docs/HANDOFF.md` y la fase actual de `docs/PLAN.md`). No releas todo el repo.
- **Al cerrar** o cuando el contexto sea largo: usa `/handoff`.
- **Una fase o subfase por conversación.** Si una tarea se sale de la fase actual, anótala en `docs/PLAN.md` en lugar de hacerla.
- **Lee bajo demanda**: `docs/DESIGN.md` para trabajo visual, `docs/CONTENT-MODEL.md` para datos. No abras los PDFs de `docs/referencias/` salvo que DESIGN.md no alcance.
- Registra en `docs/DECISIONS.md` cualquier decisión técnica que cambie el rumbo (una línea con el porqué).
- Antes de proponer una dependencia nueva, justifica por qué la plataforma o el código propio no alcanzan.

## Modo aprendizaje (el usuario quiere entender y depurar el proyecto)

- Al terminar cada tarea, agrega una sección corta **"Cómo funciona"**: qué archivo es responsable de qué, cómo se conecta con lo existente y cómo verlo en el navegador (URL exacta).
- Explica los conceptos nuevos (de Astro, CSS, TS, Sanity) la primera vez que aparecen, en lenguaje simple y con el ejemplo concreto del proyecto. No repitas lo que ya explicaste.
- Cuando algo falle, explica la causa y cómo se diagnosticó (dónde mirar, qué mensaje lo delató), no solo el arreglo.
- Mantén `docs/ARQUITECTURA.md` (mapa de carpetas, flujo de datos, guía de depuración) al día cuando aparezcan piezas nuevas.
- Comentarios en el código: breves y del _porqué_; la explicación larga va en la respuesta o en ARQUITECTURA.md.

## Stack

- **web/**: Astro (salida estática) + TypeScript estricto + CSS nativo con custom properties. Sin Tailwind ni frameworks de UI. JS del cliente solo donde haga falta (Vanilla, en `<script>` de Astro).
- **studio/**: Sanity Studio (portal admin, en español). Se crea en la Fase 3.
- **Contenido**: `web/src/content/` expone funciones (`getProjects()`, `getProject(slug)`…). Hoy leen `mock.ts`; en la Fase 4 leerán Sanity. **Los componentes nunca importan el mock ni el cliente de Sanity directamente.**
- **Deploy**: Cloudflare Pages. Publicar en Sanity → webhook → rebuild.
- **Paquetes**: **pnpm siempre, nunca npm/yarn.** No aprobar scripts de instalación (`pnpm approve-builds`) sin revisar qué paquete los pide.

## Comandos

```bash
pnpm dev      # sitio en local (http://localhost:4321)
pnpm build    # build de producción (web/dist)
pnpm check    # tipos (astro check) + eslint + prettier --check
pnpm format   # formatear todo con Prettier
```

Para que Claude levante el servidor sin bloquear la terminal: `cd web && pnpm astro dev --background` (después `pnpm astro dev stop`).

**Definición de "terminado"**: `pnpm check` y `pnpm build` pasan sin errores ni warnings nuevos, y el cambio visual se revisó contra `docs/DESIGN.md`.

## Convenciones de código

- **Componentes pequeños y de una sola responsabilidad.** Un componente `.astro` por archivo, en PascalCase (`ProjectGallery.astro`). Si pasa de ~150 líneas, divídelo.
- **TypeScript estricto**: nada de `any`; tipos del contenido en `web/src/content/types.ts` como única fuente de verdad (los esquemas de Sanity los reflejan).
- **CSS**: valores de diseño solo desde `web/src/styles/tokens.css` (colores, tipos, tamaños, espacios). Estilos con alcance (`<style>` en el componente); global solo para reset, tipografía base y tokens. Mobile-first con `min-width`. Unidades `rem` para texto.
- **Rutas e i18n**: ES en la raíz, EN bajo `/en/`. Ningún texto de interfaz va fijo en el componente: todo sale de `web/src/i18n/`. Si falta un texto en inglés, se muestra el español.
- **Accesibilidad**: HTML semántico (`nav`, `main`, `article`, `button`), `alt` obligatorio en imágenes de contenido, foco visible, todo usable con teclado, `prefers-reduced-motion` respetado.
- **Rendimiento**: imágenes responsivas (`srcset`/`sizes`, `loading="lazy"` salvo la primera visible, `width`/`height` siempre), fuentes `.woff2` con `font-display: swap`, cero JS si no hace falta. Meta: Lighthouse ≥ 95.
- **Nombres de imágenes** (de `docs/referencias/criterios-exportacion-web.pdf`): minúsculas, sin acentos ni espacios, con guiones: `nombre-proyecto-fotografia-01.jpg`, `nombre-proyecto-planta-baja.jpg`.
- **Comentarios**: solo para explicar el _porqué_, no el _qué_.
- **Secretos**: nunca en el repo. Usar `.env` (ignorado) y documentar cada variable en `.env.example`.

## Git

- Rama principal `main`. Trabajo en ramas `feat/…`, `fix/…`, `docs/…` cuando el cambio no sea trivial.
- Commits convencionales en inglés: `feat(web): add project gallery`, `docs: update handoff`.
- **Sin atribución a Claude**: nunca agregar `Co-Authored-By`, "Generated with Claude Code" ni nada parecido en commits o PRs. El único autor es el usuario.
- Commit o push solo cuando el usuario lo pida. `/handoff` siempre hace commit y push.

## Mapa del repo

```
CLAUDE.md · README.md · package.json · pnpm-workspace.yaml
.claude/skills/{retomar,handoff}/   # flujo de conversaciones
docs/PLAN.md            # fases y checkboxes
docs/HANDOFF.md         # estado actual + siguiente paso
docs/DECISIONS.md       # decisiones (fecha · qué · por qué)
docs/DESIGN.md          # especificación visual de la maqueta
docs/ARQUITECTURA.md    # cómo funciona: mapa, flujo, depuración
docs/CONTENT-MODEL.md   # modelo de contenido (Fase 2+)
docs/referencias/       # PDFs y logo originales
web/                    # Astro (Fase 1+)
studio/                 # Sanity (Fase 3+)
```

## Cuentas y accesos

Todas las cuentas (GitHub, Sanity, Cloudflare) son del usuario; él da acceso a su hermano. No pedir ni guardar credenciales en el repo.
