# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.7c hecho → siguiente: 2.7b (Índice), o el logo (2.2) si ya llegaron los SVG

## Hecho en la última sesión

- **Animación del acordeón** con View Transitions nativas entre documentos: `@view-transition` (dentro de `prefers-reduced-motion: no-preference`) y reglas `::view-transition-*` en `web/src/styles/global.css`; tokens `--duration-nav` (500 ms) y `--ease-nav` en `web/src/styles/tokens.css`.
- `web/src/components/SiteNav.astro`: `view-transition-name` por sección (`nav-projects`…) y por lista (`nav-list-projects`/`-news`), clases `nav-section` / `nav-list`. Títulos y listas presentes en ambas páginas muestran solo la foto nueva (sin fantasma regular/bold ni estiramiento); la lista que aparece entra al ~65 % del movimiento.
- **Scroll solo de la lista abierta** (sin barra): `.sections` alto 100 %, `.open` encogible, `.entries` con `overflow-y: auto`. Escritorio: `.nav` en `web/src/layouts/SiteLayout.astro` es `sticky` con alto fijo; celular: `.menu-nav` con `min-block-size: 0` en `web/src/components/SiteMenu.astro`.
- `<script is:inline>` en `SiteNav.astro`: guarda/restaura el scroll de la lista en `sessionStorage` (`nav-scroll-<sección>`), lleva el activo a la vista, repite tras `document.fonts.ready` y al abrir el menú celular.
- `web/src/content/mock.ts`: `stub()` acepta `photoFrom`; 12 proyectos de relleno (036–051) para probar la lista larga, marcados para quitar.
- Docs: ARQUITECTURA.md (scroll de la lista, §View Transitions, 3 filas de depuración, fila de capturas corregida), DECISIONS.md (3 filas), DESIGN.md §4.3, PLAN.md (2.7c ✓; retomar suavidad de la animación en Fase 7; nota de Speculation Rules para Fase 5/7; estado del logo).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints) · pnpm build: ✅ (66 páginas) · capturas a 1440 px y 390 px (menú celular y `/proyectos` en página) + cuadros de la transición en cámara lenta (CDP `Animation.setPlaybackRate`).

## Siguiente paso (exacto)

1. Si ya están los SVG del logo en `_privado/logo/`: comparar contra el texto actual (capturas a 1440/390 de portada, banda y menú celular) y, si gana, cambiar solo el interior de `web/src/components/Logo.astro` (SVG en `web/src/assets/`).
2. **2.7b Índice** (DESIGN.md §4.4b): `web/src/pages/proyectos/indice.astro` (+ ruta EN) y `components/ProjectIndex*.astro`, detrás de `features.projectIndex` (`web/src/config.ts`). Hoy el enlace "Índice" ya sale en la nav y da 404.
3. Capturas a 1440 y 390 px.

## Preguntas abiertas / bloqueos

- Logo: solo llegaron PNG cuadrados de 2254 px; el usuario los pidió en SVG/PDF (recortados, texto en contornos, monograma "TT" aparte). ¿Dónde se usa la variante "Taller de Arquitectura"?
- Animación de la nav: al usuario no le termina de parecer _smooth_ (el paso a bold se nota). Se pospuso a la Fase 7 con ideas en PLAN.md.
- Validar con el cliente: nav en la página en celular (`/inicio`, `/proyectos`, `/noticias`); encabezado de ficha en celular; paneles sin barra; textos del cursor.
- Noticias: `externalUrl` y `relatedProject` sin lugar en la ficha. `OFL.txt` de Ortica y fotos reales pendientes.

## Contexto útil (no obvio en el código)

- **Números de proyecto** (016, 018…) son la numeración real del taller; no renumerar. El relleno usa números libres (036+).
- **No apagar el servidor del usuario**: si `pnpm astro dev --background` dice "already running", usarlo sin `astro dev stop`.
- **Capturas**: script CDP sin dependencias en el scratchpad (se borra; reescribirlo): Chrome headless + `WebSocket` de Node, `Emulation.setDeviceMetricsOverride` (390 px con `mobile: true`), `Page.captureScreenshot`. Para ver una View Transition: `Animation.enable` + `Animation.setPlaybackRate(0.1)` antes de navegar y capturar varios cuadros tras el clic.
- La carga de la página nueva no es el cuello de botella de la animación (~50–90 ms en dev y en build local).
- Con `build.format: 'file'`, comparar rutas siempre con `getPathname(Astro.url)`.
