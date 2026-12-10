# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.6 hecho → siguiente: 2.7 (Noticias, Taller, Contacto, páginas de sección)

## Hecho en la última sesión

- Ficha de proyecto `/proyectos/[slug]` y `/en/projects/[slug]` (`web/src/pages/proyectos/[slug].astro`, `web/src/pages/en/projects/[slug].astro`, `getStaticPaths` con `getProjects()`) → vista `web/src/views/ProjectView.astro`.
- Componentes de ficha reutilizables para noticias: `EntryHeader` (título/años/ubicación, va en `slot="band"`), `EntryPanels` (dos paneles), `EntryText` (entrada, párrafos, créditos), `RichText`, `PanelImage` (imagen que cabe en el panel vía `100cqb`), `ViewSwitch` (botones Texto/Planos con `aria-pressed`), `CursorLabel` (etiqueta "Ver planos"/"Ver texto"). Todos en `web/src/components/`.
- `web/src/scripts/entry-panels.ts`: único JS; cambio de vista (`data-view` en `[data-entry]`), clic en el panel derecho en escritorio, cursor-etiqueta con `transform`. Marca `data-ready`; sin JS se ven texto y planos seguidos.
- `web/src/layouts/SiteLayout.astro`: prop `fit` (escritorio: página de `100dvh`, fila `minmax(0, 1fr)`); el slot `band` va envuelto en `.band-extra`: a la derecha en escritorio, segunda línea de la banda en celular.
- `web/src/i18n/ui.ts`: claves `entry.*` (Fotografías, Ver, Texto, Planos, Ver planos, Ver texto).
- Panel de texto termina `2 × --nav-step` antes del fondo para no encimarse con ES/EN (pendiente de PLAN.md resuelto).
- Docs: ARQUITECTURA.md §3d (ficha) + 3 filas de depuración; DECISIONS.md (2 botones aria-pressed, encabezado en celular, sin barra de scroll); PLAN.md (2.6 ✓, detalles "premium" anotados en Fase 7).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints; Prettier limpio) · pnpm build: ✅ (28 páginas) · capturas revisadas: 1440 px (texto, planos tras clic, cursor-etiqueta, EN) y 390 px (texto y planos).

## Siguiente paso (exacto)

1. **2.7** Páginas de sección `/proyectos`, `/noticias` (+ `/en/projects`, `/en/news`): `SiteLayout` con `section` y centro en blanco (hoy dan 404 desde la nav).
2. Ficha de noticia `/noticias/[slug]` (+ EN) reutilizando `EntryHeader` + `EntryPanels` + `EntryText` (detalles: fecha con `formatDate`, ubicación). Crear `NewsView.astro`.
3. Taller `/taller` (DESIGN.md §4.6, datos de `getStudioPage()`) y Contacto `/contacto` (§4.7, `getSiteSettings()`).
4. Capturas a 1440 y 390 px de cada una.

## Preguntas abiertas / bloqueos

- El usuario revisará la ficha con su hermano (cliente); pueden venir ajustes. Por validar: encabezado de ficha en celular alineado a la izquierda, paneles sin barra de scroll, textos del cursor.
- Confirmar con el cliente: en celular, `/inicio` muestra la nav en la página (DECISIONS.md).
- `OFL.txt` oficial de Ortica, logo final (SVG en trazos) y fotos reales siguen pendientes.

## Contexto útil (no obvio en el código)

- **No apagar el servidor del usuario**: si `pnpm astro dev --background` dice "already running", es el `pnpm dev` del usuario; usarlo y no correr `astro dev stop` (lo mata con exit 143).
- **Capturas con interacción**: script CDP sin dependencias en el scratchpad (no en el repo): lanza Chrome con `--remote-debugging-port`, usa `WebSocket` nativo de Node 24, `Emulation.setDeviceMetricsOverride` para 390 px (evita el truco del iframe) e `Input.dispatchMouseEvent` para el cursor.
- Con `build.format: 'file'`, comparar rutas siempre con `getPathname(Astro.url)`.
- Para volver a ver la portada en dev: borrar `tt:splashSeenAt` en Local Storage.
