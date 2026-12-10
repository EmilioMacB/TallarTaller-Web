# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.7b hecho → siguiente: 2.8 (rutas EN + selector + textos en `i18n/`), o el logo (2.2) si ya llegaron los SVG

## Hecho en la última sesión

- **Índice de proyectos** (DESIGN.md §4.4b) detrás de `features.projectIndex` (`web/src/config.ts`): `/proyectos/indice` · `/en/projects/list`.
  - `web/src/pages/proyectos/[...index].astro` y `web/src/pages/en/projects/[...index].astro`: ruta con parámetro para que `getStaticPaths` devuelva `[]` con el interruptor apagado (la página no se genera; probado).
  - `web/src/views/ProjectIndexView.astro` → `components/ProjectIndex.astro` (tabla, anchos de columna, `table-layout: fixed`) → `components/ProjectIndexRow.astro` (fila entera clicable con `a::after`, miniatura de portada `position: fixed` en la columna central al hover/foco, lazy y oculta: sin JS).
  - Tabla en la columna derecha; en celular solo Nº / Proyecto / Año (clase `.wide` oculta Ubicación y Tipo).
- Ruta EN cambiada a `/en/projects/list` en `web/src/i18n/routes.ts` (`/en/projects/index` chocaba con `/en/projects` en Cloudflare Pages).
- `web/src/i18n/ui.ts`: claves `index.*` (encabezados de la tabla). `web/src/styles/tokens.css`: `--fw-sans-active: 500` (máximo del subset de Figtree).
- `web/src/components/SiteNav.astro`: "Índice (N)" con conteo de proyectos, línea de aire debajo (`li.lead`, `padding-block-end: 1lh`) y subrayado fino al hover en todos los enlaces de la nav (solo `hover: hover`).
- Docs: ARQUITECTURA.md §3f (+2 filas de depuración), DECISIONS.md (5 filas), DESIGN.md §4.3 y §4.4b, PLAN.md (2.7b ✓).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints) · pnpm build: ✅ (68 páginas) · capturas a 1440 px (ES/EN, con hover) y 390 px del Índice y de la nav.

## Siguiente paso (exacto)

1. Si ya están los SVG del logo en `_privado/logo/`: comparar contra el texto actual (1440/390 de portada, banda y menú celular) y, si gana, cambiar solo el interior de `web/src/components/Logo.astro` (SVG en `web/src/assets/`).
2. **2.8**: mucho ya existe (rutas EN en `web/src/pages/en/`, `i18n/routes.ts`, `LanguageSwitcher.astro`). Auditar qué falta: textos fijos que no salgan de `i18n/ui.ts`, `hreflang`/canonical en `BaseLayout`, selector en la portada (DESIGN.md §6), respaldo al español. Marcar en PLAN.md lo que ya estaba.
3. Capturas a 1440 y 390 px.

## Preguntas abiertas / bloqueos

- Índice: el usuario se lo mostrará a su hermano. Si lo rechaza, borrar los archivos listados en ARQUITECTURA.md §3f.
- Logo: solo hay PNG cuadrados de 2254 px; se pidieron SVG/PDF (recortados, texto en contornos, monograma "TT" aparte). ¿Dónde se usa la variante "Taller de Arquitectura"?
- Animación de la nav: al usuario no le parece del todo _smooth_ (se nota el paso a bold). Pospuesto a la Fase 7.
- Validar con el cliente: nav en la página en celular, encabezado de ficha en celular, paneles sin barra, textos del cursor, peso 500 como "negrita" de la sans.
- Noticias: `externalUrl` y `relatedProject` sin lugar en la ficha. `OFL.txt` de Ortica y fotos reales pendientes.

## Contexto útil (no obvio en el código)

- **Números de proyecto** (016, 018…) son la numeración real del taller; no renumerar. El relleno usa 036+ y hace que el Índice diga "(24)"; con contenido real dirá 12.
- **No apagar el servidor del usuario**: si `pnpm astro dev --background` dice "already running", usarlo sin `astro dev stop`.
- **Capturas**: script CDP sin dependencias en el scratchpad (se borra; reescribirlo): Chrome headless + `WebSocket` de Node, `Emulation.setDeviceMetricsOverride` (390 px con `mobile: true`), `Page.captureScreenshot`; para hover, `Input.dispatchMouseEvent` tipo `mouseMoved`.
- Con `build.format: 'file'`, comparar rutas siempre con `getPathname(Astro.url)`; y evitar rutas que terminen en `/index` (Cloudflare las trata como la carpeta).
- Figtree solo trae pesos 300–500; para una negrita real hay que regenerar el subset (ARQUITECTURA.md §3c).
