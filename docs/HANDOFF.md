# HANDOFF — 2026-12-09

## Fase actual
Fase 0 terminada (falta solo el push) → **siguiente: Fase 1 — Esqueleto del sitio**

## Hecho en la última sesión
- Plan completo y decisiones de stack: Astro + Sanity + Cloudflare Pages + pnpm, ES/EN (ver `docs/DECISIONS.md`).
- Repo git local en `main` con `.gitignore`, `.editorconfig`, `package.json` (scripts raíz) y `pnpm-workspace.yaml` (`web`, `studio`).
- Referencias copiadas a `docs/referencias/` (maqueta, criterios de exportación, logo).
- `CLAUDE.md`, `README.md`, `docs/PLAN.md`, `docs/DECISIONS.md`, `docs/CONTENT-MODEL.md` (borrador).
- `docs/DESIGN.md`: la maqueta pasada a texto (retícula, tipos, estados de la nav, ficha de dos paneles, celular).
- Skills `.claude/skills/retomar` y `.claude/skills/handoff`; permisos en `.claude/settings.json`.

## Estado de verificación
- Sin código todavía (`web/` y `studio/` no existen).

## Siguiente paso (exacto)
1. Si el usuario ya creó el repo en GitHub: `git remote add origin <url>` y `git push -u origin main`.
2. Fase 1: crear Astro en `web/` con pnpm (plantilla mínima, TS strictest), `name: "web"` en su `package.json`.
3. Endurecer pnpm (verificar opciones de seguridad de pnpm 11 como `minimumReleaseAge`) y revisar `pnpm approve-builds`.
4. Prettier + ESLint con plugins de Astro; script `check` = `astro check && eslint .`.
5. i18n de Astro (`es` por defecto sin prefijo, `en` con prefijo) y carpetas `src/{styles,layouts,components,pages,i18n,content}`.
6. Verificar `pnpm check` y `pnpm build` desde la raíz.

## Preguntas abiertas / bloqueos
- **Usuario**: crear el repo privado en su GitHub y pasar la URL.
- **Usuario**: pasar el archivo de Ortica (`.otf`) para la Fase 2. No usar el Avenir local (licencia de macOS, sin uso web).
- Preguntas de diseño en `docs/DESIGN.md` §8 (Índice, `/inicio`, frecuencia de la portada, logo, panel de planos, selector ES/EN). No bloquean la Fase 1.

## Contexto útil (no obvio en el código)
- pnpm 11.9.0 ya está instalado vía nvm (Node 24.14); no hace falta corepack.
- El cliente quiere ver primero la maquetación con una entrada de ejemplo (Metiche Lab) antes de meterse con Sanity.
