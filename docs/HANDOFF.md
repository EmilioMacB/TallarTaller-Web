# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.3 y 2.4 hechos → siguiente: 2.5 (con repaso móvil previo)

## Hecho en la última sesión

- `web/src/layouts/BaseLayout.astro`: SEO base desde `getSiteSettings()` (título `Página · Tallar Taller`, description, canonical, `hreflang` es/en/x-default, Open Graph con imagen 1200×630 vía `getImage`, `twitter:card`). Prop obligatoria `alternates`; `slot="head"`.
- `web/src/layouts/SiteLayout.astro`: retícula interna (banda superior con logo → `/inicio`, `slot="band"` para el encabezado de la ficha, nav abajo izquierda, ES/EN abajo derecha, enlace "Saltar al contenido"). Celular: una columna provisional.
- Componentes: `Logo.astro` (placeholder "Tallar" Figtree + "Taller" Ortica; tamaños `logo`/`display`), `SiteNav.astro` (4 secciones, estado cerrado; `aria-current` "page"/"true"), `LanguageSwitcher.astro`.
- Vistas compartidas ES/EN en `web/src/views/` (`SplashView`, `HomeView`); `pages/` solo las invoca: `/`, `/en`, `/inicio`, `/en/home`.
- Portada con expiración: script `is:inline` en el `<head>` redirige a Inicio si `tt:splashSeenAt` tiene menos de `config.splash.ttlHours`; "Entrar" guarda la hora.
- `i18n/routes.ts`: `Alternates` + `getAlternates()`. `i18n/utils.ts`: `getPathname()`. `i18n/ui.ts`: claves `nav.label`, `lang.label`, `a11y.skip`; se quitaron `site.tagline/location` (ahora salen de `getSiteSettings()`).
- `tokens.css`: `--col-nav`/`--col-gutter` en `vw`; nuevo `--splash-gap`.
- Docs: ARQUITECTURA.md (§2, §3 con flujo página→vista→layouts, slots, portada; depuración), DECISIONS.md (3 filas), PLAN.md (2.3–2.4 ✓; 2.5 incluye nav celular; revisión a 390 px en cada subfase).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints; Prettier limpio) · pnpm build: ✅ (4 páginas) · capturas 1440 px de `/`, `/en`, `/inicio` y 390 px de `/inicio` revisadas contra DESIGN.md.

## Siguiente paso (exacto)

1. Repaso móvil (390 px) de la portada e `/inicio`: aire, tamaños, orden; ajustar en `SplashView.astro`, `SiteLayout.astro` y `tokens.css` (bloque base = celular). Referencia: DESIGN.md §5.
2. **2.5** Nav en acordeón (DESIGN.md §4.3) en `SiteNav.astro` + versión celular (botón "Menú" a la derecha, nav a pantalla completa, §5). La nav de escritorio ya ocupa la fila 2 de la retícula; el acordeón necesitará que estire a toda la altura (hoy `align-self: end`).
3. Capturas a 1440 y 390 px con Chrome headless (`--headless=new --user-data-dir=<scratchpad> --window-size=… --screenshot=…`).

## Preguntas abiertas / bloqueos

- `OFL.txt` oficial de Ortica: la primera línea de `web/public/fonts/OFL-ortica.txt` es provisional.
- Logo final (SVG en trazos) y fotos reales siguen pendientes.

## Contexto útil (no obvio en el código)

- Con `build.format: 'file'`, en el build `Astro.url.pathname` trae `.html` (`/en.html`). Comparar siempre con `getPathname(Astro.url)`.
- Astro compacta el HTML: un salto de línea entre elementos en línea desaparece (por eso el logo tiene los dos spans en una línea).
- Para volver a ver la portada en dev: borrar `tt:splashSeenAt` en Local Storage.
- La píldora oscura abajo al centro en dev es la toolbar de Astro, no parte del sitio.
- Pendientes en PLAN.md: posible choque ES/EN con el panel de texto (2.6) y tamaño del pie de la portada (2.10).
