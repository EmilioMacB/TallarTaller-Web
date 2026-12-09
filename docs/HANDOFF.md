# HANDOFF — 2026-12-09

## Fase actual

Fase 2 — Maquetación con contenido de ejemplo · 2.1 hecho, 2.2 casi (falta el logo SVG) → siguiente: 2.3

## Hecho en la última sesión

- Capa de datos en `web/src/content/`: `types.ts` (modelo; `L<T>`, `RichText`, `GalleryImage`, `Project`, `News`, `StudioPage`, `SiteSettings`), `mock.ts` (12 proyectos; Metiche Lab completo con texto de la maqueta + traducción EN provisional; 3 noticias; Taller; ajustes), `format.ts` (`localize`, `formatProjectNumber`, `formatYears`, `formatDate`) e `index.ts` (único punto de importación `@/content`: `getProjects`, `getProject`, `getNews`, `getNewsItem`, `getStudioPage`, `getSiteSettings`).
- 19 imágenes temporales en `web/src/assets/mock/` (fotos horizontales/verticales y 2 planos sobre blanco), generadas con `scripts/make-placeholders.swift` (solo macOS).
- Fuentes en `web/public/fonts/`: `ortica-light/bold.woff2`, `figtree-var.woff2`, `figtree-italic-var.woff2` (subset latino, Figtree con peso 300–500) + `OFL-figtree.txt` y `OFL-ortica.txt`.
- Sans alternativa elegida: **Figtree** a peso 330 (comparada con Avenir Book y Nunito Sans; ver DECISIONS.md).
- `web/src/styles/tokens.css` (escala de DESIGN.md §2–3, mobile-first, escritorio desde 64rem) y `global.css` (`@font-face`, reset, tipografía base, `:focus-visible`, `.visually-hidden`, reduced motion). `BaseLayout.astro` importa `global.css` y precarga Ortica Light y Figtree.
- `web/src/pages/index.astro`: lista temporal de proyectos para comprobar la capa de datos (se reemplaza en 2.4).
- Docs: ARQUITECTURA.md §3b–3c (flujo de datos, cómo regenerar fuentes/imágenes) y guía de depuración; CONTENT-MODEL.md (News, RichText, imagen); DECISIONS.md; DESIGN.md §2 (Figtree).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints; Prettier limpio) · pnpm build: ✅ · dev: `/`, `/en` y `/fonts/*.woff2` → 200.

## Siguiente paso (exacto)

1. **2.3** `web/src/layouts/SiteLayout.astro` (logo arriba a la izquierda, banda superior, nav abajo a la izquierda, selector ES/EN abajo a la derecha, pie) sobre `BaseLayout.astro`; ampliar `BaseLayout` con SEO base (description/og desde `getSiteSettings()`). Retícula: DESIGN.md §3; tokens ya en `tokens.css` (`--col-nav`, `--band-top`, `--content-top`, `--nav-step`…).
2. **2.4** Portada `/` (expiración con `config.splash`, DESIGN.md §4.1), `/inicio` y `Logo.astro` con placeholder ("Tallar" en Figtree + "Taller" en Ortica). Quitar la lista temporal de `pages/index.astro`.
3. Pendiente de 2.2 cuando haya material: logo SVG en trazos (`web/src/assets/logo.svg`).

## Preguntas abiertas / bloqueos

- `OFL.txt` oficial de Ortica (Collletttivo): la primera línea de `web/public/fonts/OFL-ortica.txt` es provisional; reemplazarla por el copyright real.
- Logo final y fotos reales siguen pendientes (se usan placeholders).

## Contexto útil (no obvio en el código)

- Las fuentes se convirtieron con `fonttools` en un venv temporal (no es dependencia); el comando exacto está en ARQUITECTURA.md §3c. Si se cambia el rango de caracteres, regenerar las cuatro.
- Figtree tiene altura-x mayor que Avenir (0.50 vs 0.47 em): si el texto se ve grande junto a la maqueta, bajar `--fs-body`/`--fs-meta` en `tokens.css` en vez de tocar componentes.
- `--space-paragraph: 1lh` se evalúa en el elemento donde se usa (una línea en blanco de su propio interlineado).
- Las fichas de los 11 proyectos sin contenido tienen `body: { es: [] }`, 1 foto y sin planos: sirven para probar los casos vacíos (sin planos = sin cursor especial).
