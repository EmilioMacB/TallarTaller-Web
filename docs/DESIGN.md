# DESIGN.md — Especificación visual

Fuente: `docs/referencias/maqueta-pagina-web-concepto.pdf` (9 capturas de escritorio) y `docs/referencias/logo-tipografias.png`.
Este archivo **sustituye a la maqueta** en las conversaciones. Ábrela solo si algo de aquí no alcanza, y entonces actualiza este archivo.

> **Escala**: las capturas miden 1456 px de ancho y parecen reducidas (~0.75×) de una pantalla de 1920 px. Las medidas de abajo son **proporciones** medidas en la captura más una **propuesta en px para un viewport de 1440 px**. El ajuste final se hace en el navegador, con la maqueta al lado.

## 1. Carácter

Blanco, silencioso, tipográfico. Mucho aire, sin líneas, cajas ni sombras ni color de interfaz: el color lo ponen las fotos. La jerarquía se marca con **peso (negritas = activo)** y tamaño, nunca con color.

## 2. Tipografía

| Rol               | Fuente                                                                                        | Uso                                                       |
| ----------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Serif (marca/nav) | **Ortica Light** (Collletttivo, OFL). Ortica Bold para los estados activos                    | Logo "Tallar Taller", navegación, títulos, pie            |
| Sans (lectura)    | **Avenir Book** → en desarrollo, **Figtree** (OFL, variable, peso 330) hasta decidir licencia | Textos largos, "Entrar", datos de contacto, año/ubicación |

Escala propuesta (1440 px; ajustar):

| Token          | Px aprox. | Dónde                                                                              |
| -------------- | --------- | ---------------------------------------------------------------------------------- |
| `--fs-display` | 48        | Título de portada                                                                  |
| `--fs-logo`    | 24        | Logo arriba a la izquierda                                                         |
| `--fs-nav`     | 18        | Proyectos / Noticias / Taller / Contacto                                           |
| `--fs-title`   | 18 (bold) | Título de proyecto arriba a la derecha                                             |
| `--fs-sublist` | 13        | Lista "+ 016 / Atelier Metiche", "Índice"                                          |
| `--fs-body`    | 13        | Texto de proyecto/taller (sans), interlineado ~1.25, un poco de tracking (~0.02em) |
| `--fs-meta`    | 13        | Año, ubicación, créditos, "Entrar", contacto                                       |
| `--fs-caption` | 10        | Pie de plano ("Planta baja")                                                       |

Colores: fondo `#fff`, texto `#000`. Nada más.

### Logo (decisión del cliente, obligatoria)

**"Tallar" en Avenir Book + "Taller" en Ortica Light**, como en `logo-tipografias.png` (la maqueta lo muestra todo en Ortica; manda la lámina del logo). Como el Avenir local no tiene licencia web, el logo se sirve como **SVG con el texto convertido a trazos** (`web/src/assets/logo.svg`): exportado desde el archivo de diseño o generado a partir de las fuentes locales. Lleva `aria-label="Tallar Taller"`. Aplica al logo de arriba a la izquierda y al título de la portada.
**Mientras no haya logo final**: el componente `Logo.astro` muestra un _placeholder_ en texto: "Tallar" con la sans alternativa + "Taller" en Ortica. Cuando llegue el logo (o se genere el SVG a partir de las fuentes de `_privado/fuentes/`), solo se cambia el interior de `Logo.astro`.

## 3. Retícula de escritorio (proporciones medidas en la captura de 1456 px)

```
| 38 | nav 170 | imágenes 586 | 37 | texto 586 | 39 |
  2.6%   11.7%      40.2%      2.5%    40.2%    2.7%
```

- Márgenes laterales ≈ 38 px (2.6 %). El logo arranca un poco más adentro (≈ 52 px): **normalizar al mismo margen** salvo que digan lo contrario.
- **Banda superior** (≈ 100 px desde arriba): logo a la izquierda; a la derecha, el encabezado del proyecto (título bold + año + ubicación, alineado a la derecha).
- **Zona de contenido**: empieza en ≈ 27 % de la altura (≈ 205 px de 754) y termina en el margen inferior (≈ 40–47 px).
- **Nav inferior**: el último elemento queda a ≈ 45 px del borde de abajo. Paso entre líneas ≈ 26 px.

## 4. Pantallas

### 4.1 Portada `/` (pág. 1)

- "Tallar Taller" (Ortica Light, display) centrado en horizontal y apenas arriba del centro vertical.
- "Entrar" (sans, meta) centrado, ≈ 130 px debajo. Es un enlace a `/inicio`.
- Pie: izquierda "Taller de Arquitectura" (Ortica); derecha "Guadalajara, Jalisco. México." (Ortica), alineados al margen inferior.
- Sin logo ni nav.
- **Frecuencia (decisión del cliente)**: la portada aparece en la primera visita y otra vez solo cuando ha pasado **un buen rato**. Un refresh o volver a abrir el sitio poco después **no** la muestra: entra directo a `/inicio`.
  - Implementación: al hacer clic en "Entrar" se guarda en `localStorage` la hora (`tt:splashSeenAt`). Un script mínimo en el `<head>` de `/` revisa si esa hora es más reciente que `config.splash.ttlHours` (propuesta: **6 h**) y, si sí, hace `location.replace('/inicio')` antes de pintar la página, así no hay parpadeo. Sin JS, la portada se muestra siempre. Hacer clic en "Entrar" cuenta como haberla visto; abrir directo una página interna no.
  - Dentro del sitio nada enlaza a `/`: el logo lleva a `/inicio`.

### 4.2 Inicio `/inicio` (pág. 2)

- Logo arriba a la izquierda. Nav vertical abajo a la izquierda: Proyectos, Noticias, Taller, Contacto (Ortica Light, regular). **El centro queda en blanco a propósito** (confirmado por el cliente: look editorial y limpio). Nada se despliega hasta que el usuario elige una sección.
- El logo de las páginas internas lleva a `/inicio`, no a la portada.

### 4.3 Navegación en acordeón (págs. 3, 6, 8, 9)

Una sola columna izquierda con dos zonas: **arriba** (desde el inicio del contenido) y **abajo** (pegada al margen inferior).

- **Sección con lista abierta** (Proyectos o Noticias): suben a la zona de arriba las secciones anteriores (regular), la sección abierta (**bold**) y su lista. Las secciones siguientes se quedan abajo.
  - Proyectos abierto: `Proyectos` (bold) → `Índice` → `+ 016 / Atelier Metiche` … ; abajo: Noticias, Taller, Contacto.
  - Noticias abierto: `Proyectos` (regular) → `Noticias` (bold) → `+ XIV Bienal Arq. Jal` … ; abajo: Taller, Contacto.
- **Sección sin lista** (Taller, Contacto): las cuatro se quedan abajo y la activa va en **bold**.
- Lista: tamaño sublist, prefijo `+ `, formato de proyecto `+ 018 / Metiche Lab.` (número de 3 dígitos). El elemento activo va en **bold**. Paso entre elementos ≈ 24–28 px.
- "Índice" (si está activo) muestra el conteo, `Índice (24)`, y lleva una línea en blanco antes de las fichas: así se lee como opción y no como subtítulo.
- Al pasar el cursor (solo mouse/trackpad), los enlaces de la nav se subrayan con una línea fina. La negrita queda reservada para "estás aquí".
- Implementación: enlaces normales (no requieren JS). Flex en columna con un separador `flex: 1` después de la lista abierta.
- Lista larga: solo la lista abierta hace scroll (sin barra visible); las secciones de arriba y de abajo se quedan fijas. El elemento activo siempre queda a la vista.
- Animación entre páginas (View Transitions): las secciones se deslizan a su lugar nuevo y la lista aparece con un fundido; sin animación con movimiento reducido o en navegadores sin soporte.

### 4.4 Ficha de proyecto `/proyectos/[slug]` (págs. 4–5)

- Banda superior derecha: **"Metiche Lab"** (Ortica bold, title) / "2023-2024" / "Guadalajara, México." (sans, meta), todo alineado a la derecha.
- Columna izquierda: nav con Proyectos abierto y el proyecto en bold.
- **Dos paneles con scroll independiente** (decisión del cliente; ver DECISIONS.md):
  - En escritorio la página mide exactamente `100dvh` y no tiene scroll general.
  - **Panel de imágenes** (columna central): fotos en vertical, una debajo de otra, cada una ajustada a la caja del panel (máx. ancho de la columna y máx. alto del panel; las verticales se centran, como en la pág. 5). Scroll propio.
  - **Panel derecho** (columna derecha): texto del proyecto + créditos, con su propio scroll.
  - **Clic en el panel de texto → ese mismo panel derecho se vuelve un scroll con los planos** (confirmado por el cliente; como en la pág. 5, plano con su pie "Planta baja"). Otro clic regresa al texto.
  - **Cursor que lo anuncia**: al pasar el mouse sobre el panel derecho, el cursor del sistema se cambia por una etiqueta pequeña que sigue al puntero: "Ver planos" (o "Ver texto" si ya están los planos). Ortica, tamaño sublist, negro. Se implementa con un elemento que sigue `pointermove` (con `transform`) y `cursor: none` solo en ese panel; solo con `(hover: hover) and (pointer: fine)`. Fallback: `cursor: pointer`.
  - Accesible: el disparador es un `<button>` con `aria-pressed` y una etiqueta oculta para lectores de pantalla; funciona con Enter y Espacio y tiene foco visible. Fundido suave, desactivado con `prefers-reduced-motion`. Si el proyecto no tiene planos, no hay cambio ni cursor especial.
- Texto: sans, body, **alineado a la derecha**. La primera línea (subtítulo, p. ej. "Rehabilitación de vivienda moderna para albergar provisionalmente una fábrica de chocolate.") va separada como entrada. Párrafos separados por una línea en blanco. Se respetan las divisiones silábicas con `hyphens: auto` (`lang` correcto).
- Créditos al final, alineados a la derecha: etiqueta en _itálica_ (`Equipo:`, `Construcción:`, `Fotografías:`) y el valor debajo.
- Planos: fondo blanco (así lo piden los criterios de exportación), pie pequeño abajo a la izquierda.

### 4.4b Índice `/proyectos/indice` (EN `/en/projects/list`) — propuesta desechable

No está definido en la maqueta; se construye como **propuesta para presentar al cliente** y debe poder quitarse sin tocar nada más.

- **Diseño**: tabla tipográfica en la columna derecha (la central queda para la miniatura; ver DECISIONS.md), sin líneas ni cajas. Columnas: `Nº` · `Proyecto` · `Año` · `Ubicación` · `Tipo`, en sans (meta), encabezados en Ortica. Filas ordenadas por número.
- **Al pasar el cursor** por una fila: la fila va en bold (sans 500, el máximo del subset) y aparece la miniatura de portada del proyecto, fija en la columna central. En celular no hay miniatura, solo la lista, con Nº, Proyecto y Año.
- Cada fila enlaza a la ficha.
- **Desechable**: vive solo en `components/ProjectIndex*.astro`, `views/ProjectIndexView.astro` y `pages/proyectos/[...index].astro` (+ `pages/en/projects/[...index].astro`), y se activa con un solo interruptor (`features.projectIndex` en `web/src/config.ts`; en Sanity, un switch en Ajustes). Apagado = el enlace "Índice" desaparece del menú y la ruta no se genera. Si el cliente lo rechaza, se borran esos archivos y el interruptor.
- Requiere en el modelo el campo `type` (L<string>, ej. "Rehabilitación", "Vivienda"), que es opcional.

### 4.5 Noticias `/noticias`, `/noticias/[slug]` (págs. 6–7)

- Mismo patrón que proyectos: lista en el acordeón y ficha con el mismo componente de dos paneles. En la maqueta el contenido de la noticia es de ejemplo (repite Metiche Lab).

### 4.6 Taller `/taller` (pág. 8)

- Nav: las cuatro abajo, `Taller` en bold.
- Columna derecha (desde el inicio del contenido): "Tallar Taller" (Ortica) y luego párrafos sans alineados a la derecha:
  > Fundado en 2023, parte de la postura de entender la Arquitectura como un oficio. Un cúmulo de información e ideas aprendidas mediante la práctica, experiencia, estudio y reflexión.
  >
  > Como en todo oficio, el saber se transmite de generación en generación formando un legado. En este sentido nos gusta pensar que nuestro trabajo busca conservar, poner en valor y formar parte de una tradición arquitectónica, desde Guadalajara, México.
  >
  > El trabajo de Tallar Taller ha sido presentado como parte de la selección de proyectos de la 14va Bienal de Arquitectura de Jalisco.

### 4.7 Contacto `/contacto` (pág. 9)

- Nav: las cuatro abajo, `Contacto` en bold.
- Al centro (horizontal y vertical): `info.tallartaller@gmail.com` (enlace `mailto:`) y debajo `ig: @tallar_taller` (enlace a Instagram). Sans, meta.
- Pie derecho: "Guadalajara, Jalisco. México." (Ortica).

## 5. Celular (no está en la maqueta: propuesta)

- Logo arriba a la izquierda; botón "Menú" (texto, no ícono) arriba a la derecha que abre la nav a pantalla completa con el mismo acordeón.
- Ficha: encabezado → imágenes (scroll normal) → pestañas "Texto / Planos" → texto y créditos. Sin paneles independientes.
- Portada igual, centrada.

## 6. Selector de idioma

Confirmado por el cliente: **"ES / EN" discreto, abajo a la derecha** (alineado con la última línea de la nav), en Ortica, tamaño sublist; el idioma activo va en bold. Fácil de encontrar pero sin llamar la atención. Aparece en todas las páginas, también en la portada, a la derecha junto al pie de ubicación. En Contacto convive con el pie de ubicación (el selector va debajo). Cada enlace lleva a la misma página en el otro idioma.

## 7. Contenido de ejemplo (para el mock de la Fase 2)

**Proyectos** (número / nombre): 016 Atelier Metiche · 017 Estudio GL. · 018 Metiche Lab. · 022 Tallar Taller · 023 Proesa · 025 M.A. 189 · 026 Solé 70 · 029 Barra Metiche · 031 Casa Huerta · 032 M. Dieguez · 033 El viejo · 034 A. Ortega.
Solo **018 Metiche Lab** tiene ficha completa (texto íntegro en la pág. 4 del PDF): 2023-2024, Guadalajara, México. Equipo: Santiago Permansú, Luis Maciel. Construcción: Tallar Taller. Fotografías: Santiago Permansú, Valeria Sánchez, Luis Maciel.

**Noticias**: XIV Bienal Arq. Jal · Ateneo Tapatío · 30° Concurso ARPAFIL.

## 8. Preguntas abiertas de diseño

Todas resueltas: `/inicio` en blanco (§4.2) · logo Avenir + Ortica (§2) · Índice desechable (§4.4b) · portada con expiración (§4.1) · planos en el panel derecho con cursor-etiqueta (§4.4) · ES/EN abajo a la derecha (§6).
Por validar con el cliente cuando vea la Fase 2: duración exacta de la portada (6 h), textos del cursor ("Ver planos" / "Ver texto") y la propuesta de Índice.
