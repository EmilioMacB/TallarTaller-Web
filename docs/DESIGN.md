# DESIGN.md — Especificación visual

Fuente: `docs/referencias/maqueta-pagina-web-concepto.pdf` (9 capturas de escritorio) y `docs/referencias/logo-tipografias.png`.
Este archivo **sustituye a la maqueta** en las conversaciones. Ábrela solo si algo de aquí no alcanza, y entonces actualiza este archivo.

> **Escala**: las capturas miden 1456 px de ancho y parecen reducidas (~0.75×) de una pantalla de 1920 px. Las medidas de abajo son **proporciones** medidas en la captura más una **propuesta en px para un viewport de 1440 px**. El ajuste final se hace en el navegador, con la maqueta al lado.

## 1. Carácter
Blanco, silencioso, tipográfico. Mucho aire, sin líneas, cajas ni sombras ni color de interfaz: el color lo ponen las fotos. La jerarquía se marca con **peso (negritas = activo)** y tamaño, nunca con color.

## 2. Tipografía
| Rol | Fuente | Uso |
|---|---|---|
| Serif (marca/nav) | **Ortica Light** (Collletttivo, OFL). Ortica Bold para los estados activos | Logo "Tallar Taller", navegación, títulos, pie |
| Sans (lectura) | **Avenir Book** → en desarrollo, **alternativa libre** (comparar Figtree / Nunito Sans) hasta decidir licencia | Textos largos, "Entrar", datos de contacto, año/ubicación |

Escala propuesta (1440 px; ajustar):
| Token | Px aprox. | Dónde |
|---|---|---|
| `--fs-display` | 48 | Título de portada |
| `--fs-logo` | 24 | Logo arriba a la izquierda |
| `--fs-nav` | 18 | Proyectos / Noticias / Taller / Contacto |
| `--fs-title` | 18 (bold) | Título de proyecto arriba a la derecha |
| `--fs-sublist` | 13 | Lista "+ 016 / Atelier Metiche", "Índice" |
| `--fs-body` | 13 | Texto de proyecto/taller (sans), interlineado ~1.25, un poco de tracking (~0.02em) |
| `--fs-meta` | 13 | Año, ubicación, créditos, "Entrar", contacto |
| `--fs-caption` | 10 | Pie de plano ("Planta baja") |

Colores: fondo `#fff`, texto `#000`. Nada más.

### Logo (decisión del cliente, obligatoria)
**"Tallar" en Avenir Book + "Taller" en Ortica Light**, como en `logo-tipografias.png` (la maqueta lo muestra todo en Ortica; manda la lámina del logo). Como el Avenir local no tiene licencia web, el logo se sirve como **SVG con el texto convertido a trazos** (`web/src/assets/logo.svg`): exportado desde el archivo de diseño o generado a partir de las fuentes locales. Lleva `aria-label="Tallar Taller"`. Aplica al logo de arriba a la izquierda y al título de la portada.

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
- Implementación: enlaces normales (no requieren JS). Flex en columna con un separador `flex: 1` después de la lista abierta.

### 4.4 Ficha de proyecto `/proyectos/[slug]` (págs. 4–5)
- Banda superior derecha: **"Metiche Lab"** (Ortica bold, title) / "2023-2024" / "Guadalajara, México." (sans, meta), todo alineado a la derecha.
- Columna izquierda: nav con Proyectos abierto y el proyecto en bold.
- **Dos paneles con scroll independiente** (decisión del cliente; ver DECISIONS.md):
  - En escritorio la página mide exactamente `100dvh` y no tiene scroll general.
  - **Panel de imágenes** (columna central): fotos en vertical, una debajo de otra, cada una ajustada a la caja del panel (máx. ancho de la columna y máx. alto del panel; las verticales se centran, como en la pág. 5). Scroll propio.
  - **Panel derecho** (columna derecha): texto del proyecto + créditos, con su propio scroll.
  - **Clic en el panel de texto → ese panel muestra los planos** (como en la pág. 5, donde el plano ocupa la columna derecha con su pie "Planta baja"). Otro clic regresa al texto. ⚠️ *Interpretación por confirmar: podría ser también que el cambio ocurra en el panel central.*
  - Accesible: el disparador es un `<button>` con `aria-pressed` + una etiqueta discreta "Planos / Texto"; funciona con Enter y Espacio; fundido suave (desactivado con `prefers-reduced-motion`). Si el proyecto no tiene planos, no hay cambio ni etiqueta.
- Texto: sans, body, **alineado a la derecha**. La primera línea (subtítulo, p. ej. "Rehabilitación de vivienda moderna para albergar provisionalmente una fábrica de chocolate.") va separada como entrada. Párrafos separados por una línea en blanco. Se respetan las divisiones silábicas con `hyphens: auto` (`lang` correcto).
- Créditos al final, alineados a la derecha: etiqueta en *itálica* (`Equipo:`, `Construcción:`, `Fotografías:`) y el valor debajo.
- Planos: fondo blanco (así lo piden los criterios de exportación), pie pequeño abajo a la izquierda.

### 4.4b Índice `/proyectos/indice` — propuesta desechable
No está definido en la maqueta; se construye como **propuesta para presentar al cliente** y debe poder quitarse sin tocar nada más.
- **Diseño**: tabla tipográfica a todo el ancho de las columnas central y derecha, sin líneas ni cajas. Columnas: `Nº` · `Proyecto` · `Año` · `Ubicación` · `Tipo`, en sans (meta), encabezados en Ortica. Filas ordenadas por número.
- **Al pasar el cursor** por una fila: la fila va en bold y aparece la miniatura de portada del proyecto, fija en la columna central. En celular no hay miniatura, solo la lista.
- Cada fila enlaza a la ficha.
- **Desechable**: vive solo en `components/ProjectIndex*.astro` y en `pages/proyectos/indice.astro` (+ la ruta EN), y se activa con un solo interruptor (`features.projectIndex` en `web/src/config.ts`; en Sanity, un switch en Ajustes). Apagado = el enlace "Índice" desaparece del menú y la ruta no se genera. Si el cliente lo rechaza, se borran esos archivos y el interruptor.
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
No está en la maqueta. Propuesta: "ES / EN" discreto en Ortica (tamaño sublist), abajo a la derecha en las páginas internas (en Contacto convive con el pie de ubicación). Validar con el cliente.

## 7. Contenido de ejemplo (para el mock de la Fase 2)
**Proyectos** (número / nombre): 016 Atelier Metiche · 017 Estudio GL. · 018 Metiche Lab. · 022 Tallar Taller · 023 Proesa · 025 M.A. 189 · 026 Solé 70 · 029 Barra Metiche · 031 Casa Huerta · 032 M. Dieguez · 033 El viejo · 034 A. Ortega.
Solo **018 Metiche Lab** tiene ficha completa (texto íntegro en la pág. 4 del PDF): 2023-2024, Guadalajara, México. Equipo: Santiago Permansú, Luis Maciel. Construcción: Tallar Taller. Fotografías: Santiago Permansú, Valeria Sánchez, Luis Maciel.

**Noticias**: XIV Bienal Arq. Jal · Ateneo Tapatío · 30° Concurso ARPAFIL.

## 8. Preguntas abiertas de diseño
Resueltas: `/inicio` en blanco (§4.2) · logo Avenir + Ortica (§2) · Índice como propuesta desechable (§4.4b).
1. ¿La portada con "Entrar" sale **siempre** que alguien abre tallartaller.com, o solo la primera vez (las siguientes entraría directo a `/inicio`)? Propuesta: siempre, y la navegación interna nunca regresa a ella.
2. Confirmar que el clic en el texto cambia **el panel derecho** a planos (§4.4).
3. Ubicación del selector ES/EN (§6).
