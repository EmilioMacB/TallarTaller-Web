# HANDOFF — 2026-12-09

## Fase actual
Fase 0 terminada → **siguiente: Fase 1 — Esqueleto del sitio**

## Hecho en la última sesión
- Plan, stack y decisiones (ver `docs/DECISIONS.md`): Astro + Sanity + Cloudflare Pages + pnpm, ES/EN.
- Repo con `origin` = `https://github.com/EmilioMacB/TallarTaller-Web.git`; `main` ya subido.
- `CLAUDE.md`, `README.md`, `docs/{PLAN,DECISIONS,DESIGN,CONTENT-MODEL}.md`, skills `/retomar` y `/handoff`, `.claude/settings.json`.
- Respuestas del cliente ya integradas en `docs/DESIGN.md`: `/inicio` en blanco (§4.2), logo Avenir + Ortica en SVG (§2), Índice como propuesta desechable (§4.4b).
- Carpeta `_privado/` (ignorada por git) para las fuentes originales.

## Estado de verificación
- Sin código todavía (`web/` y `studio/` no existen).

## Siguiente paso (exacto)
1. Fase 1: crear Astro en `web/` con pnpm (plantilla mínima, TS strictest), `name: "web"` en su `package.json`.
2. Endurecer pnpm (verificar opciones de seguridad de pnpm 11 como `minimumReleaseAge`) y revisar `pnpm approve-builds`.
3. Prettier + ESLint con plugins de Astro; script `check` = `astro check && eslint .`.
4. i18n de Astro (`es` por defecto sin prefijo, `en` con prefijo), carpetas `src/{styles,layouts,components,pages,i18n,content}` y `src/config.ts` con `features.projectIndex`.
5. Verificar `pnpm check` y `pnpm build` desde la raíz.

## Preguntas abiertas / bloqueos
- Ninguno para la Fase 1. Todas las preguntas de diseño están resueltas (`docs/DESIGN.md` §8).
- Falta el logo final: se usa un placeholder en `Logo.astro` (DESIGN.md §2).
- Fuentes ya en `_privado/fuentes/`. Para convertir a `.woff2` en la Fase 2 hace falta una herramienta (fonttools/brotli en un venv de Python o un paquete de npm); no está instalada.

## Contexto útil (no obvio en el código)
- pnpm 11.9.0 ya está instalado vía nvm (Node 24.14); no hace falta corepack.
- Imágenes de Metiche Lab: todavía no hay; usar imágenes temporales en el mock.
- El Avenir local tiene licencia de escritorio (macOS): nunca subirlo al repo ni servirlo en el sitio; solo sirve para generar el logo en trazos.
