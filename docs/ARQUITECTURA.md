# ARQUITECTURA.md — Cómo funciona el proyecto

Guía para entender y depurar el proyecto: qué hace cada parte, dónde vive y cómo se conectan. Se actualiza al cerrar cada fase (`/handoff`).

## 1. La idea general

```
Tu hermano (admin)        Sanity (Fase 3+)            Cloudflare (Fase 5+)          Visitante
──────────────────        ────────────────            ────────────────────          ─────────
Sube un proyecto  ──►  Guarda textos e imágenes  ──►  Reconstruye el sitio   ──►  Ve HTML ya hecho,
en el Studio            (base de datos + CDN)          (astro build)                rápido, sin esperar
```

- **Astro** es un _generador de sitios estáticos_: en el momento del **build** lee el contenido, arma cada página como un archivo `.html` terminado y lo guarda en `web/dist/`. El visitante recibe esos archivos tal cual; no hay un servidor "pensando" en cada visita. Por eso es rápido y barato.
- Hoy (Fases 1–2) el contenido sale de un archivo local de ejemplo (`web/src/content/mock.ts`). En la Fase 4 saldrá de Sanity, **sin cambiar los componentes**.

## 2. Mapa de carpetas: quién es responsable de qué

| Ruta                     | Responsable de…                                                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `package.json` (raíz)    | Atajos para todo el proyecto (`pnpm dev`, `build`, `check`, `format`). Reenvían a `web/`.                                                                          |
| `pnpm-workspace.yaml`    | Qué carpetas son paquetes (`web`, `studio`) y las reglas de seguridad al instalar dependencias.                                                                    |
| `pnpm-lock.yaml`         | Versiones exactas instaladas. **No se edita a mano**; lo actualiza pnpm.                                                                                           |
| `.prettierrc.json`       | Reglas de formato del código (comillas, ancho de línea…).                                                                                                          |
| `web/astro.config.mjs`   | Configuración de Astro: dominio, salida estática, idiomas, formato de URLs.                                                                                        |
| `web/tsconfig.json`      | Reglas de TypeScript y el atajo `@/` = `web/src/`.                                                                                                                 |
| `web/eslint.config.js`   | Reglas que detectan errores de código (variables sin usar, imports de tipos…).                                                                                     |
| `web/src/pages/`         | **Cada archivo es una URL.** `pages/index.astro` → `/`; `pages/en/index.astro` → `/en`; `pages/proyectos/[slug].astro` → `/proyectos/metiche-lab`.                 |
| `web/src/layouts/`       | El "marco" que envuelve las páginas. `BaseLayout.astro` = `<html>`, `<head>`, idioma, título.                                                                      |
| `web/src/components/`    | Piezas reutilizables (Nav, Logo, Galería…). _(Fase 2)_                                                                                                             |
| `web/src/styles/`        | `tokens.css` (colores, tamaños, fuentes, espacios: el único lugar con valores) y `global.css` (`@font-face`, reset, tipografía base). Se cargan en `BaseLayout`.   |
| `web/src/i18n/ui.ts`     | Textos fijos de la interfaz en ES/EN ("Proyectos", "Entrar"…).                                                                                                     |
| `web/src/i18n/routes.ts` | Qué URL tiene cada sección en cada idioma (`/proyectos` ↔ `/en/projects`). `getPath()` arma los enlaces.                                                           |
| `web/src/i18n/utils.ts`  | Detecta el idioma por la URL (`getLangFromUrl`) y da la función `t()` para traducir.                                                                               |
| `web/src/config.ts`      | Interruptores globales: Índice prendido/apagado, horas de la portada.                                                                                              |
| `web/src/content/`       | Capa de datos. `types.ts` (forma del contenido), `mock.ts` (ejemplo), `format.ts` (`localize`, `formatYears`…), `index.ts` (lo único que se importa: `@/content`). |
| `web/public/`            | Archivos que se copian tal cual. `public/fonts/` = Ortica y Figtree en `.woff2` + sus licencias OFL.                                                               |
| `web/dist/`              | **Resultado del build** (se genera, no se edita, git lo ignora).                                                                                                   |
| `studio/`                | Portal admin de Sanity. _(Fase 3)_                                                                                                                                 |
| `docs/`                  | Plan, decisiones, diseño, handoff y esta guía.                                                                                                                     |
| `_privado/`              | Fuentes originales con licencia de escritorio. Git la ignora.                                                                                                      |

## 3. Cómo se arma una página (ejemplo: `/en`)

1. Astro ve `web/src/pages/en/index.astro` → esa es la URL `/en`.
2. El bloque entre `---` (arriba) corre **solo durante el build**: importa cosas y prepara datos (`useTranslations('en')`).
3. El HTML de abajo usa esos datos (`{t('site.tagline')}` → "Architecture Studio").
4. Todo va dentro de `<BaseLayout>`, que pone `<html lang="en">` porque `getLangFromUrl` vio `/en` en la URL.
5. `pnpm build` escribe el resultado en `web/dist/en.html`.

## 3b. Flujo de datos del contenido

```
mock.ts (hoy) / Sanity (Fase 4)  →  content/index.ts  →  página .astro  →  componente
                                     getProjects()        await …          recibe props
```

- Las páginas importan **solo** `@/content` (`index.ts`). Si mañana los datos vienen de Sanity, cambia `index.ts` y nada más.
- Campos bilingües (`L<T>` = `{ es, en? }`): se muestran con `localize(campo, lang)`, que cae al español si falta el inglés.
- Imágenes del mock: `web/src/assets/mock/`, cargadas en `mock.ts` con `import.meta.glob` (Vite las importa todas de una vez; si falta una, `img()` lanza un error con el nombre). Se regeneran con `swift scripts/make-placeholders.swift web/src/assets/mock` (solo macOS).

## 3c. Fuentes

- `web/public/fonts/`: Ortica Light/Bold y Figtree (variable, peso 300–500, normal e itálica), con _subset_ latino. Se declaran en `global.css` (`@font-face`) y las dos más usadas se precargan en `BaseLayout`.
- Se generaron con `fonttools` en un entorno de Python temporal (no es dependencia del proyecto):
  `pyftsubset Fuente.otf --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" --layout-features='*' --flavor=woff2 --output-file=fuente.woff2`
  (para Figtree, antes `fonttools varLib.instancer Figtree.ttf wght=300:500`).

## 4. Cómo verlo en tu navegador

```bash
cd "/Users/emiliomaciel/TallarTaller Web"
pnpm install        # solo la primera vez o cuando cambian dependencias
pnpm dev            # levanta el servidor local
```

Abre **http://localhost:4321** (ES) y **http://localhost:4321/en** (EN). Al guardar un archivo, la página se recarga sola. Para detenerlo: `Ctrl + C` en la terminal.

Para ver **exactamente** lo que se publicará: `pnpm build && pnpm preview` (sirve `web/dist/`).

## 5. Depurar: qué revisar cuando algo falla

| Síntoma                                  | Dónde mirar                                                                                                                |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Rojo en VS Code / `pnpm check` falla     | Lee el mensaje: archivo y línea. `astro check` = tipos; `eslint` = reglas de código; `prettier` = formato (`pnpm format`). |
| La página no carga en `pnpm dev`         | La **terminal** donde corre `pnpm dev`: los errores de Astro salen ahí y también como un recuadro en el navegador.         |
| Una URL da 404                           | ¿Existe el archivo en `web/src/pages/`? ¿La ruta está en `i18n/routes.ts`?                                                 |
| Texto en el idioma equivocado            | `i18n/ui.ts` (¿existe la clave en ambos idiomas?) y `getLangFromUrl` en `i18n/utils.ts`.                                   |
| Algo se ve mal                           | Navegador → clic derecho → **Inspeccionar**: qué CSS aplica y de qué componente viene.                                     |
| Comportamiento interactivo raro (clic)   | Inspeccionar → pestaña **Console**: errores de JavaScript.                                                                 |
| Funciona en `dev` pero no publicado      | `pnpm build && pnpm preview` para reproducir la versión de producción en local.                                            |
| Una fuente no carga (se ve Times/Arial)  | Inspeccionar → **Network**, filtro "Font": ¿`/fonts/…woff2` da 200? Luego **Computed** → `font-family` del elemento.       |
| "Imagen de mock no encontrada"           | El nombre en `mock.ts` no coincide con un archivo de `web/src/assets/mock/` (sin `.jpg` en el nombre que se pasa a `img`). |
| `pnpm install` falla por "build scripts" | Es la protección de `pnpm-workspace.yaml` (`allowBuilds`): revisar qué paquete lo pide antes de permitirlo.                |
