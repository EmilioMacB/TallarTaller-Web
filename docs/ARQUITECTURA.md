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

| Ruta                     | Responsable de…                                                                                                                                                                                                                                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json` (raíz)    | Atajos para todo el proyecto (`pnpm dev`, `build`, `check`, `format`). Reenvían a `web/`.                                                                                                                                                                                                                              |
| `pnpm-workspace.yaml`    | Qué carpetas son paquetes (`web`, `studio`) y las reglas de seguridad al instalar dependencias.                                                                                                                                                                                                                        |
| `pnpm-lock.yaml`         | Versiones exactas instaladas. **No se edita a mano**; lo actualiza pnpm.                                                                                                                                                                                                                                               |
| `.prettierrc.json`       | Reglas de formato del código (comillas, ancho de línea…).                                                                                                                                                                                                                                                              |
| `web/astro.config.mjs`   | Configuración de Astro: dominio, salida estática, idiomas, formato de URLs.                                                                                                                                                                                                                                            |
| `web/tsconfig.json`      | Reglas de TypeScript y el atajo `@/` = `web/src/`.                                                                                                                                                                                                                                                                     |
| `web/eslint.config.js`   | Reglas que detectan errores de código (variables sin usar, imports de tipos…).                                                                                                                                                                                                                                         |
| `web/src/pages/`         | **Cada archivo es una URL.** `pages/index.astro` → `/`; `pages/en/index.astro` → `/en`; `pages/inicio.astro` → `/inicio`. Son archivos de 3 líneas que llaman a una vista. `[slug].astro` = una página por cada proyecto (ver §3d).                                                                                    |
| `web/src/views/`         | **Una pantalla completa por archivo** (`SplashView`, `HomeView`, `SectionView`, `ProjectView`, `NewsView`, `StudioView`, `ContactView`), compartida por la página ES y la EN. Aquí vive el contenido real de cada página.                                                                                              |
| `web/src/layouts/`       | El "marco". `BaseLayout` = `<html>`, `<head>`, idioma y SEO (título, descripción, imagen al compartir, `hreflang`). `SiteLayout` = retícula interna: logo, nav, ES/EN.                                                                                                                                                 |
| `web/src/components/`    | Piezas reutilizables: `Logo` (placeholder en texto), `SiteNav` (nav en acordeón), `SiteMenu` (contenedor de la nav: columna en escritorio, pantalla completa en celular), `LanguageSwitcher` (ES / EN). Ficha: `EntryHeader`, `EntryPanels`, `EntryText`, `PanelImage`, `ViewSwitch`, `CursorLabel`, `RichText` (§3d). |
| `web/src/scripts/`       | TypeScript del navegador que un componente importa en su `<script>`: `entry-panels.ts` (Texto ↔ Planos y cursor-etiqueta).                                                                                                                                                                                             |
| `web/src/styles/`        | `tokens.css` (colores, tamaños, fuentes, espacios: el único lugar con valores) y `global.css` (`@font-face`, reset, tipografía base). Se cargan en `BaseLayout`.                                                                                                                                                       |
| `web/src/i18n/ui.ts`     | Textos fijos de la interfaz en ES/EN ("Proyectos", "Entrar"…).                                                                                                                                                                                                                                                         |
| `web/src/i18n/routes.ts` | Qué URL tiene cada sección en cada idioma (`/proyectos` ↔ `/en/projects`). `getPath()` arma los enlaces.                                                                                                                                                                                                               |
| `web/src/i18n/utils.ts`  | `getPathname` (ruta limpia, sin `.html`), `getLangFromUrl` (idioma por la URL) y `t()` para traducir.                                                                                                                                                                                                                  |
| `web/src/config.ts`      | Interruptores globales: Índice prendido/apagado, horas de la portada.                                                                                                                                                                                                                                                  |
| `web/src/content/`       | Capa de datos. `types.ts` (forma del contenido), `mock.ts` (ejemplo), `format.ts` (`localize`, `formatYears`…), `index.ts` (lo único que se importa: `@/content`).                                                                                                                                                     |
| `web/public/`            | Archivos que se copian tal cual. `public/fonts/` = Ortica y Figtree en `.woff2` + sus licencias OFL.                                                                                                                                                                                                                   |
| `web/dist/`              | **Resultado del build** (se genera, no se edita, git lo ignora).                                                                                                                                                                                                                                                       |
| `studio/`                | Portal admin de Sanity. _(Fase 3)_                                                                                                                                                                                                                                                                                     |
| `docs/`                  | Plan, decisiones, diseño, handoff y esta guía.                                                                                                                                                                                                                                                                         |
| `_privado/`              | Fuentes originales con licencia de escritorio. Git la ignora.                                                                                                                                                                                                                                                          |

## 3. Cómo se arma una página (ejemplo: `/en/home`)

```
pages/en/home.astro → views/HomeView.astro → layouts/SiteLayout.astro → layouts/BaseLayout.astro
   (la URL)             (qué hay en la página)   (logo, nav, ES/EN)          (<html>, <head>, SEO)
```

1. Astro ve `web/src/pages/en/home.astro` → esa es la URL `/en/home`. El archivo solo dice `<HomeView />`.
2. El bloque entre `---` (arriba de cada `.astro`) corre **solo durante el build**: importa cosas y prepara datos (`getSiteSettings()`, `useTranslations('en')`).
3. `SiteLayout` y `BaseLayout` deducen el idioma con `getLangFromUrl` (ven `/en/…`) y ponen `<html lang="en">`, los textos de la nav y el selector.
4. Cada vista le pasa al layout `alternates` = la misma página en ES y EN (`getAlternates('home')`): con eso se arman el selector ES/EN y las etiquetas `hreflang` para Google.
5. `pnpm build` escribe el resultado en `web/dist/en/home.html`.

**Slots** (concepto de Astro): un layout deja "huecos" (`<slot />`) que rellena quien lo usa. `SiteLayout` tiene el hueco principal (el `<main>`) y uno con nombre, `slot="band"`, para el lado derecho de la banda superior (el encabezado de la ficha; en celular `SiteLayout` lo baja a una segunda línea de la banda). `BaseLayout` tiene `slot="head"` para meter cosas en el `<head>`: lo usa la portada para su script.

### La portada y su expiración (`views/SplashView.astro`)

- Al hacer clic en "Entrar", un script guarda la hora en `localStorage` (`tt:splashSeenAt`, ver `config.ts`).
- En la siguiente visita a `/`, un script **en línea dentro del `<head>`** (`is:inline`: Astro no lo procesa ni lo mueve) compara esa hora con `config.splash.ttlHours`. Si no ha pasado el tiempo, hace `location.replace('/inicio')` antes de pintar nada. `define:vars` le pasa al script los valores de `config.ts`.
- Para volver a ver la portada mientras desarrollas: DevTools → **Application → Local Storage → localhost:4321** → borra `tt:splashSeenAt`.

### La nav en acordeón (`components/SiteNav.astro`) y el menú celular (`components/SiteMenu.astro`)

- Cada página le dice a `SiteLayout` su sección (`section="projects"`); el layout se la pasa a `SiteMenu` → `SiteNav`.
- `SiteNav` pide la lista de esa sección (`getProjects()` o `getNews()`) y la pinta debajo de su título. La ficha activa se marca comparando su `href` con `getPathname(Astro.url)` → `aria-current="page"` → negritas.
- **Dos zonas con CSS**: la nav es una columna flex; la sección que viene _después_ de la abierta lleva `margin-block-start: auto`, que se come todo el espacio libre y empuja al fondo esa sección y las siguientes. Sin sección abierta, el empuje va en la primera, así que las cuatro quedan abajo.
- **Celular**: el botón "Menú" (en la banda de `SiteLayout`) tiene `popovertarget="site-menu"`, y `SiteMenu` es un `<div popover>`. El atributo HTML **`popover`** hace que el navegador abra el elemento encima de todo (la "capa superior"), lo cierre con Esc y devuelva el foco al botón, sin JavaScript nuestro. Cerrado, el navegador le pone `display: none`; en escritorio el CSS lo anula y el `div` vuelve a ser la columna izquierda.
- **Inicio y páginas de sección en celular** no usan el botón: `HomeView` y `SectionView` (`/proyectos`, `/noticias`) pasan `inlineNav` y la nav se queda en la página, abajo a la izquierda, porque ahí es el único contenido.
- JS del menú: si la ventana pasa a escritorio con el menú abierto, un `matchMedia` lo cierra (un popover abierto no se puede devolver a la retícula con CSS).
- **Solo la lista hace scroll**: en escritorio `.nav` (en `SiteLayout`) mide lo que queda de la ventana bajo `--content-top` y es `position: sticky`. Dentro, `.sections` mide el 100%, la sección abierta (`.open`) puede encogerse (`min-block-size: 0`) y su lista (`.entries`) tiene `overflow-y: auto` sin barra visible (`scrollbar-width: none`). Las secciones de abajo nunca se mueven. En celular, dentro del menú pasa lo mismo; con `inlineNav` la nav no tiene alto fijo y la lista sale completa.
- **Scroll de la lista entre páginas**: cada clic carga una página nueva, y la lista empezaría arriba. Un `<script is:inline>` justo después de la nav guarda el scroll en `sessionStorage` al salir (`pagehide`), lo restaura en la siguiente y, si el elemento activo quedó fuera de la vista, mueve solo la lista. Es `is:inline` porque así corre _antes_ de pintar (un `<script>` normal de Astro es un módulo y corre después: la lista saltaría). Se repite al cargar las fuentes (`document.fonts.ready`), porque con Ortica los nombres largos se parten en dos líneas y la lista crece.

### La animación entre páginas (View Transitions, `styles/global.css`)

- **Qué es**: una función del navegador. Con `@view-transition { navigation: auto; }` en el CSS, al ir de una página a otra _del mismo sitio_ el navegador toma una "foto" de la página vieja y otra de la nueva y anima entre ellas. Sin JS ni librerías; cada página sigue siendo HTML normal.
- **Qué se mueve**: los elementos con el mismo `view-transition-name` en las dos páginas se emparejan y se deslizan de su lugar viejo al nuevo. `SiteNav` le pone `nav-projects`, `nav-news`, `nav-studio` y `nav-contact` a los títulos de sección (con `style=` porque cada uno necesita su propio nombre). Por eso, de `/taller` a `/proyectos`, "Proyectos" sube desde abajo.
- **La lista**: se llama `nav-list-projects` o `nav-list-news` y lleva `view-transition-class: nav-list`. Si solo existe en la página nueva (`:only-child`), aparece con un fundido que espera a que las secciones se muevan; si solo existe en la vieja, se va rápido. Entre dos fichas de proyecto la lista existe en ambas y casi no cambia.
- **Sin fantasma**: los títulos llevan `view-transition-class: nav-section`. Cuando un título o la lista están en las dos páginas, se oculta la foto vieja y se muestra solo la nueva desde el primer cuadro (el bold cambia al instante y solo se anima el movimiento). Por defecto el navegador encimaría las dos fotos a media opacidad (regular + bold) y además las estiraría porque miden distinto: eso se veía "trabado". La foto nueva del título va con `inline-size: auto` (su tamaño natural) para que no se estire.
- **Todo lo demás** (contenido, logo) se funde con la animación por defecto del navegador, más corta (`--duration-fade`) para que las dos páginas estén encimadas el menor tiempo posible.
- **Para revisarla en cámara lenta**: DevTools → menú ⋮ → More tools → **Animations** → velocidad 10%.
- **Ritmo**: `--duration-nav` y `--ease-nav` en `tokens.css`.
- **Dónde no hay animación**: con `prefers-reduced-motion: reduce` (la regla está dentro de `@media (prefers-reduced-motion: no-preference)`) y en navegadores sin View Transitions entre documentos (hoy Firefox): ahí la navegación es normal.

## 3d. La ficha de proyecto (`/proyectos/[slug]`)

```
pages/proyectos/[slug].astro → views/ProjectView.astro → SiteLayout (fit, section="projects")
                                 ├─ slot="band": EntryHeader (título, años, ubicación)
                                 └─ EntryPanels (fotos | panel derecho) ← slot: EntryText (entrada, párrafos, créditos)
```

- **Rutas dinámicas** (concepto de Astro): `[slug].astro` es una plantilla. Su función `getStaticPaths()` devuelve la lista de proyectos (`getProjects()`), y Astro genera una página por cada uno durante el build (`/proyectos/metiche-lab.html`…). Cada página recibe su proyecto en `Astro.props`.
- **Dos paneles (escritorio)**: `SiteLayout` con `fit` fija `.site` a `100dvh` con `overflow: hidden`, y la fila de contenido usa `minmax(0, 1fr)` (un `1fr` solo crece con el contenido). Dentro, `EntryPanels` es una retícula de dos columnas y cada panel tiene `overflow-y: auto`: scroll propio.
- **Imágenes que caben en el panel**: cada panel declara `container-type: size` y `PanelImage` limita la imagen con `max-block-size: 100cqb` (**unidades de contenedor**: `1cqb` = 1 % del alto del contenedor). Así una foto vertical nunca es más alta que el panel y queda centrada. `<Image>` de `astro:assets` genera varias versiones (`srcset`) y el navegador elige según `sizes`.
- **Texto ↔ Planos**: `ViewSwitch` pinta dos botones con `aria-pressed` ("Texto" / "Planos"). En celular son pestañas visibles; en escritorio quedan ocultos a la vista (siguen funcionando con teclado y lector de pantalla) y el clic en cualquier parte del panel hace el cambio. El estado vive en `data-view="text|drawings"` del contenedor; el CSS esconde la vista que no toca.
- **Mejora progresiva**: el script (`web/src/scripts/entry-panels.ts`) pone `data-ready` al terminar. Sin JS no hay pestañas y se ven texto y planos seguidos.
- **Cursor-etiqueta** (`CursorLabel`): un `<span>` con `position: fixed` que el script mueve con `transform` en cada `pointermove`; el CSS pone `cursor: none` en el panel solo con `(hover: hover) and (pointer: fine)` (mouse o trackpad).
- **ES/EN**: el panel derecho termina `2 × --nav-step` antes del fondo para no quedar debajo del selector.
- **Celular**: sin `fit` efectivo (es solo de escritorio): encabezado → fotos → pestañas → texto, con el scroll normal de la página.
- **Ficha de noticia** (`/noticias/[slug]` → `views/NewsView.astro`, `section="news"`): las mismas piezas. En la banda, título + fecha (`formatDate`) + ubicación si la hay. Si la noticia no trae fotos, `EntryPanels` no pinta el panel izquierdo y el texto se queda en la columna derecha (`grid-column: 2`).

## 3e. Páginas de sección, Taller y Contacto

| URL (ES · EN)                 | Página → vista                                | Qué hace                                                                                                                                                   |
| ----------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/proyectos` · `/en/projects` | `pages/proyectos/index.astro` → `SectionView` | Acordeón abierto con la lista y centro en blanco. `index.astro` dentro de una carpeta = la URL de la carpeta.                                              |
| `/noticias` · `/en/news`      | `pages/noticias/index.astro` → `SectionView`  | Igual, con la lista de noticias.                                                                                                                           |
| `/taller` · `/en/studio`      | `pages/taller.astro` → `StudioView`           | `getStudioPage()`: título en Ortica y párrafos (`RichText`) en la columna derecha (en escritorio, la mitad del área de contenido).                         |
| `/contacto` · `/en/contact`   | `pages/contacto.astro` → `ContactView`        | `getSiteSettings()`: correo (`mailto:`) e Instagram centrados en la **ventana**; la ubicación va en el slot `foot` de `SiteLayout`, justo encima de ES/EN. |

- **Slot con nombre `foot`** (concepto de Astro): `SiteLayout` tiene `<slot name="foot" />` dentro de la esquina de ES/EN. Una vista manda ahí lo que quiera con `slot="foot"` (Contacto: `<p slot="foot">`); las demás no mandan nada y el hueco no existe.
- **Contacto centrado en la ventana**: en escritorio, `.center` es una capa `position: fixed; inset: 0` (mide lo mismo que la ventana) con `place-items: center`. Tiene `pointer-events: none` para no tapar el logo ni la nav; solo los dos enlaces recuperan los clics.

## 3f. Índice de proyectos (propuesta desechable, `features.projectIndex`)

- **URL**: `/proyectos/indice` · `/en/projects/list` (no `/en/projects/index`: Cloudflare Pages sirve `…/index.html` como la carpeta, o sea, chocaría con `/en/projects`).
- **Piezas** (todas se borran juntas si el cliente lo rechaza): `pages/proyectos/[...index].astro` y `pages/en/projects/[...index].astro` → `views/ProjectIndexView.astro` → `components/ProjectIndex.astro` (tabla) → `components/ProjectIndexRow.astro` (fila + miniatura). Además: las claves `index.*` de `i18n/ui.ts`, `routes.projectIndex`, el interruptor en `config.ts` y el bloque `projectIndex` de `SiteNav.astro`.
- **Por qué `[...index]` y no `indice.astro`** (concepto de Astro): una página fija siempre se genera. Una ruta con parámetro exporta `getStaticPaths()`, que decide qué URLs existen; con el interruptor apagado devuelve `[]` y no sale ningún archivo. Se usa `[...index]` (parámetro "resto") porque así pierde en prioridad contra `[slug].astro`: Astro prueba primero `[slug]`, que no genera `indice`, y luego cae en esta.
- **En la nav** (`SiteNav.astro`): el enlace dice `Índice (N)` (N = `getProjects().length`) y su `<li class="lead">` deja una línea de aire (`padding-block-end: 1lh`; `lh` = alto de una línea del propio elemento).
- **Retícula**: la tabla va en la columna derecha (la del texto en las fichas); la central queda libre para la miniatura.
- **Miniatura sin JS**: cada fila trae su `<img class="thumb">` con `display: none` y `loading="lazy"`; `tr:hover` (o el foco del teclado) la pasa a `display: block` con `position: fixed` sobre la columna central. Una imagen lazy oculta no se descarga hasta que se muestra, así el celular (sin hover) nunca la baja.
- **Fila entera clicable**: el enlace del nombre tiene un `::after` con `position: absolute; inset: 0`, y la `tr` es `position: relative`: el pseudo-elemento cubre la fila. El contorno de foco se dibuja en ese `::after`.
- **Columnas que no bailan**: `table-layout: fixed` toma los anchos de los encabezados (`ProjectIndex.astro`), no del texto; por eso la fila en negrita no mueve nada. En celular se ocultan Ubicación y Tipo (clase `.wide`).
- **"Negrita" de la sans**: `--fw-sans-active: 500`, el máximo de nuestro subset de Figtree (300–500).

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

| Síntoma                                                           | Dónde mirar                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rojo en VS Code / `pnpm check` falla                              | Lee el mensaje: archivo y línea. `astro check` = tipos; `eslint` = reglas de código; `prettier` = formato (`pnpm format`).                                                                                                                                                                                                |
| La página no carga en `pnpm dev`                                  | La **terminal** donde corre `pnpm dev`: los errores de Astro salen ahí y también como un recuadro en el navegador.                                                                                                                                                                                                        |
| Una URL da 404                                                    | ¿Existe el archivo en `web/src/pages/`? ¿La ruta está en `i18n/routes.ts`?                                                                                                                                                                                                                                                |
| Texto en el idioma equivocado                                     | `i18n/ui.ts` (¿existe la clave en ambos idiomas?) y `getLangFromUrl` en `i18n/utils.ts`.                                                                                                                                                                                                                                  |
| Bien en `dev`, mal en el build (idioma, enlace activo, canonical) | En el build `Astro.url.pathname` trae `.html` (`/en.html`). Compara siempre con `getPathname(Astro.url)`, nunca con `pathname` directo.                                                                                                                                                                                   |
| `/` salta directo a `/inicio`                                     | Es la expiración de la portada: borra `tt:splashSeenAt` en Local Storage (ver §3).                                                                                                                                                                                                                                        |
| Vista previa al compartir (WhatsApp…)                             | Ver el `<head>` del HTML en `web/dist/`: `og:image`, `og:title`. La imagen sale de `getSiteSettings().seo.image`.                                                                                                                                                                                                         |
| El menú celular no abre / no se ve                                | Inspeccionar el `div#site-menu`: cerrado debe tener `display: none` (del navegador); abierto, la pseudoclase `:popover-open`. En la consola: `document.getElementById('site-menu').showPopover()`.                                                                                                                        |
| Capturas de celular con Chrome headless salen descentradas        | Usar `Emulation.setDeviceMetricsOverride` (CDP) con `width: 390` y `mobile: true`; cambiar solo el tamaño de la ventana no baja de ~500 px.                                                                                                                                                                               |
| La nav no anima entre páginas                                     | ¿Navegador con soporte (Chrome/Edge/Safari recientes)? ¿Movimiento reducido activado en el sistema? En Console: `CSS.supports('view-transition-class: a')`. DevTools → **Animations** permite ver la transición en cámara lenta. Un `view-transition-name` repetido en la página cancela la animación (aviso en Console). |
| La lista de la nav no hace scroll o empuja las secciones de abajo | Inspeccionar `.nav` (escritorio: alto fijo y `sticky`), `.open` (`min-block-size: 0`) y `.entries` (`overflow-y: auto`). Si una de ellas no tiene alto limitado, la lista crece en vez de hacer scroll.                                                                                                                   |
| La lista de la nav sale en otra posición al cambiar de ficha      | Application → **Session Storage** → clave `nav-scroll-projects` (o `-news`): el scroll guardado. Borrarla resetea la lista.                                                                                                                                                                                               |
| Ficha: los paneles no hacen scroll / la página entera crece       | ¿La vista pasa `fit` a `SiteLayout`? Inspeccionar `.site`: en escritorio debe medir `100dvh` y su segunda fila `minmax(0, 1fr)`.                                                                                                                                                                                          |
| Ficha: el clic no cambia a planos                                 | Inspeccionar `[data-entry]`: debe tener `data-ready` (si no, el script falló: ver Console) y `data-view` cambia al hacer clic. Sin planos en el proyecto no hay cambio.                                                                                                                                                   |
| Ficha: una foto se sale del panel                                 | El panel debe tener `container-type: size` (EntryPanels) para que `100cqb` de `PanelImage` mida contra él.                                                                                                                                                                                                                |
| Índice: no aparece la miniatura al pasar el cursor                | Solo en escritorio y con mouse (`hover: hover`). Inspeccionar la fila: su `img.thumb` debe pasar a `display: block`; en **Network** (filtro "Img") debe bajarse en ese momento.                                                                                                                                           |
| `/proyectos/indice` da 404                                        | ¿`features.projectIndex` en `true` (`config.ts`)? ¿El último segmento de `routes.projectIndex` coincide con lo que espera `getStaticPaths` en `pages/proyectos/[...index].astro`?                                                                                                                                         |
| Contacto: no se puede hacer clic en el logo o la nav              | La capa `.center` de `ContactView` cubre la ventana: debe tener `pointer-events: none` (y `auto` solo en sus enlaces).                                                                                                                                                                                                    |
| Algo se ve mal                                                    | Navegador → clic derecho → **Inspeccionar**: qué CSS aplica y de qué componente viene.                                                                                                                                                                                                                                    |
| Comportamiento interactivo raro (clic)                            | Inspeccionar → pestaña **Console**: errores de JavaScript.                                                                                                                                                                                                                                                                |
| Funciona en `dev` pero no publicado                               | `pnpm build && pnpm preview` para reproducir la versión de producción en local.                                                                                                                                                                                                                                           |
| Una fuente no carga (se ve Times/Arial)                           | Inspeccionar → **Network**, filtro "Font": ¿`/fonts/…woff2` da 200? Luego **Computed** → `font-family` del elemento.                                                                                                                                                                                                      |
| "Imagen de mock no encontrada"                                    | El nombre en `mock.ts` no coincide con un archivo de `web/src/assets/mock/` (sin `.jpg` en el nombre que se pasa a `img`).                                                                                                                                                                                                |
| `pnpm install` falla por "build scripts"                          | Es la protección de `pnpm-workspace.yaml` (`allowBuilds`): revisar qué paquete lo pide antes de permitirlo.                                                                                                                                                                                                               |
