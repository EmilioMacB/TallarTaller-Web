# HANDOFF — 2026-12-09

## Fase actual

Fase 1 terminada → **siguiente: Fase 2 — Maquetación con contenido de ejemplo**, empezando por 2.1 y 2.2.

## Hecho en la última sesión

- Historial de git limpio: ningún commit lleva `Co-Authored-By` (regla en `CLAUDE.md`).
- Astro 7.4 en `web/` (estático, TS `strictest`, alias `@/*`), con `build.format: 'file'` y `trailingSlash: 'never'`.
- i18n: `web/astro.config.mjs` (es sin prefijo, en con `/en`), `web/src/i18n/ui.ts` (textos de interfaz), `routes.ts` (rutas traducidas + `getPath()`), `utils.ts` (`getLangFromUrl`, `useTranslations`).
- `web/src/config.ts`: `features.projectIndex`, `splash.ttlHours = 6`, `splash.storageKey`.
- `web/src/layouts/BaseLayout.astro` (head, `lang`, canonical). Páginas provisionales `web/src/pages/index.astro` y `web/src/pages/en/index.astro`.
- Calidad: ESLint 10 (`web/eslint.config.js`), Prettier en la raíz (`.prettierrc.json`), scripts raíz `dev/build/preview/check/lint/format`.
- Seguridad de pnpm en `pnpm-workspace.yaml` (release age 1 día, trust policy, `strictDepBuilds`, `allowBuilds` vacío).

## Estado de verificación

- pnpm check: ✅ (0 errores, 0 warnings, 0 hints; Prettier limpio) · pnpm build: ✅ · dev: `/` y `/en` → 200.

## Siguiente paso (exacto)

1. **2.1** `web/src/content/types.ts` (según `docs/CONTENT-MODEL.md`), `mock.ts` (12 proyectos en el menú, ficha completa de Metiche Lab con el texto de `docs/DESIGN.md` §7 / PDF pág. 4, 1 noticia) e `index.ts` (`getProjects`, `getProject`, `getNews`…). Imágenes temporales: generar placeholders locales (fotos horizontales y verticales + 1–2 planos con fondo blanco) en `web/src/assets/mock/`.
2. **2.2** Convertir `_privado/fuentes/Ortica-Light.otf` y `Ortica-Bold.otf` a `.woff2` (subset latino) → `web/public/fonts/`, y agregar la licencia OFL. Elegir la herramienta (p. ej. fonttools en un venv de Python, o un paquete de npm) y justificarla. Comparar Figtree vs Nunito Sans contra Avenir y elegir la alternativa.
3. `web/src/styles/tokens.css` + `global.css` con la escala de `docs/DESIGN.md` §2.
4. Seguir con 2.3 (layouts) → 2.4 (portada + `/inicio` + `Logo.astro` placeholder).

## Preguntas abiertas / bloqueos

- Ninguno. Falta el logo final (se usa placeholder) y las fotos reales (se usan temporales).

## Contexto útil (no obvio en el código)

- Astro 7 tiene un modo de dev en segundo plano: `cd web && pnpm astro dev --background` / `pnpm astro dev stop`.
- `src/content/` es solo nuestra capa de datos (no se usan las Content Collections de Astro). Si Astro empieza a quejarse de esa carpeta, renombrarla a `src/data/` y actualizar los docs.
- Avenir local (`_privado/fuentes/AvenirLTStd-*.otf`, `.ttc`): licencia de escritorio de Adobe/Linotype. Nunca servirla ni subirla; solo sirve para generar el logo en trazos más adelante.
- El aviso de peer de `eslint-plugin-jsx-a11y` está silenciado a propósito en `pnpm-workspace.yaml`.
