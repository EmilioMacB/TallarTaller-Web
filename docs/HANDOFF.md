# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.7 hecho → siguiente: 2.7c (animación y scroll de la nav), luego 2.7b (Índice)

## Hecho en la última sesión

- Páginas de sección `/proyectos`, `/noticias` (+ `/en/projects`, `/en/news`): `web/src/pages/{proyectos,noticias}/index.astro` → `web/src/views/SectionView.astro` (acordeón abierto, centro en blanco, `inlineNav` en celular).
- Ficha de noticia `/noticias/[slug]` (+ `/en/news/[slug]`) → `web/src/views/NewsView.astro`: reusa `EntryHeader` (título, fecha con `formatDate`, ubicación), `EntryPanels` y `EntryText`.
- `web/src/components/EntryPanels.astro`: sin fotos no pinta el panel izquierdo; el panel de texto fijo en `grid-column: 2`.
- Taller `/taller` (+ `/en/studio`) → `web/src/views/StudioView.astro` (`getStudioPage()`, columna derecha).
- Contacto `/contacto` (+ `/en/contact`) → `web/src/views/ContactView.astro`: correo e Instagram centrados en la ventana (capa `fixed` con `pointer-events: none`); ubicación en el nuevo slot `foot` de `web/src/layouts/SiteLayout.astro`, encima de ES/EN.
- `web/src/i18n/ui.ts`: clave `contact.instagram` ("ig:").
- Docs: ARQUITECTURA.md §3d (noticia) y §3e nueva (sección, Taller, Contacto, slot `foot`) + fila de depuración; DECISIONS.md (4 filas); PLAN.md (2.7 ✓, 2.7c nueva).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints; Prettier limpio) · pnpm build: ✅ (42 páginas) · capturas revisadas a 1440 px (secciones, noticia con y sin fotos, Taller, Contacto) y 390 px (noticias, ficha de noticia, Taller, Contacto), comparadas con las págs. 6–9 de la maqueta.

## Siguiente paso (exacto)

1. **2.7c** (detalle en PLAN.md): animación del acordeón entre páginas con View Transitions nativas de CSS en `web/src/styles/global.css` + `view-transition-name` por sección en `web/src/components/SiteNav.astro`. Sin `<ClientRouter />` ni dependencias; respetar `prefers-reduced-motion`.
2. Scroll solo de la lista abierta en `SiteNav.astro` / `SiteMenu.astro` (secciones de abajo fijas, sin barra visible) + JS mínimo para llevar el elemento activo a la vista.
3. Para probarlo, agregar proyectos de ejemplo en `web/src/content/mock.ts` (con `stub()`), **sin renumerar** los existentes.
4. Capturas a 1440 y 390 px (y probar la animación en Chrome; en Firefox debe navegar sin animación).

## Preguntas abiertas / bloqueos

- Validar con el cliente: en celular, `/inicio`, `/proyectos` y `/noticias` muestran la nav en la página; encabezado de ficha en celular a la izquierda; paneles sin barra de scroll; textos del cursor.
- Noticias: `externalUrl` y `relatedProject` existen en el modelo pero la ficha no los muestra; definir con el cliente dónde van.
- `OFL.txt` oficial de Ortica, logo final (SVG en trazos) y fotos reales siguen pendientes.

## Contexto útil (no obvio en el código)

- **Números de proyecto**: 016, 018, 022… son la numeración real del taller (maqueta); no son consecutivos a propósito. No renumerar.
- **No apagar el servidor del usuario**: si `pnpm astro dev --background` dice "already running", es su `pnpm dev`; usarlo y no correr `astro dev stop`.
- **Capturas**: script CDP sin dependencias en el scratchpad (se borra entre sesiones; reescribirlo): Chrome headless con `--remote-debugging-port`, `WebSocket` nativo de Node 24, `Emulation.setDeviceMetricsOverride` (390 px funciona así, sin iframe), `Page.captureScreenshot`. La pastilla oscura abajo al centro es la barra de dev de Astro.
- **Ver páginas de la maqueta** sin poppler: script Swift con PDFKit (`page.thumbnail` → PNG) en el scratchpad.
- Con `build.format: 'file'`, comparar rutas siempre con `getPathname(Astro.url)`.
