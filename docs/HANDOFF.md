# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.5 hecho → siguiente: 2.6 (ficha de proyecto)

## Hecho en la última sesión

- Repaso móvil (390 px): pie de la portada en celular = lema y ubicación en dos líneas seguidas, ES/EN a la derecha de la ubicación (`web/src/views/SplashView.astro`, retícula + `display: contents`). En `/inicio`, ES/EN va abajo a la derecha alineado con "Contacto".
- `web/src/components/SiteNav.astro`: acordeón (DESIGN.md §4.3). Lista de Proyectos ("Índice" si `features.projectIndex` + "+ 016 / Atelier Metiche"…) o de Noticias. La ficha activa se marca por `href === getPathname(Astro.url)`. Las dos zonas salen de `margin-block-start: auto` en la sección siguiente a la abierta (clase `.bottom`).
- `web/src/components/SiteMenu.astro` (nuevo): contenedor de la nav. En escritorio es la columna izquierda; en celular, un `<div popover>` a pantalla completa con logo + "Cerrar". Script mínimo con `matchMedia` que lo cierra si la ventana pasa a escritorio.
- `web/src/layouts/SiteLayout.astro`: botón "Menú" (`popovertarget="site-menu"`) en la banda, solo en celular. Prop `inlineNav` deja la nav en la página. En celular la retícula es banda / main / (nav | ES/EN). En escritorio la nav estira toda la fila 2 (`min-block-size: 0`).
- `web/src/views/HomeView.astro`: usa `inlineNav` (en celular, Inicio no lleva botón "Menú").
- `web/src/i18n/ui.ts`: claves `nav.open` (Menú/Menu) y `nav.close` (Cerrar/Close).
- Docs: ARQUITECTURA.md (mapa, sección de acordeón/menú y 2 filas de depuración), DECISIONS.md (popover; nav en página en Inicio celular) y PLAN.md (2.5 ✓ y notas para 2.6 y 2.7).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints; Prettier limpio) · pnpm build: ✅ (4 páginas) · capturas revisadas contra DESIGN.md: 1440 px (Inicio, Proyectos abierto con ficha activa, Noticias abierto, Taller) y 390 px (portada, Inicio, ficha con menú cerrado y abierto). Las de estados se hicieron con páginas temporales, ya borradas.

## Siguiente paso (exacto)

1. **2.6** Ficha de proyecto `/proyectos/[slug]` y `/en/projects/[slug]` (DESIGN.md §4.4): vista compartida en `web/src/views/`, `getStaticPaths` con `getProjects()`, `SiteLayout` con `section="projects"` y `slot="band"` (título, años, ubicación).
2. Dos paneles con scroll independiente (página de `100dvh`), cambio Texto/Planos en el panel derecho con `<button aria-pressed>` y cursor-etiqueta "Ver planos".
3. Celular (§5): encabezado → imágenes → pestañas Texto/Planos. Decidir dónde va el `slot="band"` en celular (la banda ya tiene logo + "Menú"); probablemente al inicio de `<main>`.
4. Reservar espacio para ES/EN al final del panel de texto (pendiente en PLAN.md).
5. Capturas a 1440 y 390 px.

## Preguntas abiertas / bloqueos

- Confirmar con el cliente: en celular, `/inicio` muestra la nav en la página en vez de esconderla tras "Menú" (DECISIONS.md).
- `OFL.txt` oficial de Ortica (la primera línea de `web/public/fonts/OFL-ortica.txt` es provisional). Logo final (SVG en trazos) y fotos reales siguen pendientes.

## Contexto útil (no obvio en el código)

- **Capturas de celular**: Chrome headless no baja de ~500 px de ancho; a 390 px la página se maqueta a 500 y se recorta. Cargarla en un `<iframe width="390">` desde un HTML local (`--window-size=500,844`). Para ver el menú abierto: `document.getElementById('site-menu').showPopover()`.
- `/proyectos`, `/noticias`, `/taller` y `/contacto` aún no existen: los enlaces de la nav dan 404 (las páginas de sección se crean en 2.7, ver PLAN.md).
- Con `build.format: 'file'`, en el build `Astro.url.pathname` trae `.html`: comparar siempre con `getPathname(Astro.url)`.
- El popover cerrado tiene `display: none` del navegador; por eso en `SiteMenu` el `display` del celular solo se fija en `:popover-open`.
- Para volver a ver la portada en dev: borrar `tt:splashSeenAt` en Local Storage. La píldora oscura abajo en dev es la toolbar de Astro.
