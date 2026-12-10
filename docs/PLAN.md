# PLAN.md — Hoja de ruta

Estado: `[x]` hecho · `[ ]` pendiente · `[~]` en curso. **Fase actual: 2 (Fase 1 terminada; siguiente: 2.8).**
Regla: una fase (o subfase) por conversación. Lo que surja fuera de la fase va a "Pendientes sueltos".

---

## Fase 0 — Base de trabajo

- [x] Repo git (`main`), `.gitignore`, `.editorconfig`, `package.json`, `pnpm-workspace.yaml`
- [x] Referencias en `docs/referencias/` (maqueta, criterios de exportación, logo)
- [x] `CLAUDE.md`, `README.md`, `docs/PLAN.md`, `docs/HANDOFF.md`, `docs/DECISIONS.md`
- [x] `docs/DESIGN.md` (maqueta en texto) y `docs/CONTENT-MODEL.md` (borrador)
- [x] Skills `/retomar` y `/handoff`, `.claude/settings.json`
- [x] Primer commit local
- [x] Repo en GitHub (`EmilioMacB/TallarTaller-Web`), `origin` agregado y push de `main`

## Fase 1 — Esqueleto del sitio (`web/`)

- [x] Crear Astro 7 en `web/` con pnpm (plantilla mínima, TS `strictest`, alias `@/*` → `src/*`)
- [x] Endurecer pnpm en `pnpm-workspace.yaml` (`minimumReleaseAge`, `trustPolicy`, `blockExoticSubdeps`, `strictDepBuilds`, `allowBuilds`)
- [x] Prettier (+ plugin de Astro) en la raíz y ESLint 10 (+ plugin de Astro y typescript-eslint strict) en `web/`
- [x] Scripts `dev`, `build`, `preview`, `check` (`astro check` + `eslint` + `prettier --check`), `lint`, `format` desde la raíz
- [x] Config i18n de Astro (`es` sin prefijo, `en` con prefijo) + `src/i18n/{ui,routes,utils}.ts` con rutas traducidas
- [x] `src/config.ts` (`features.projectIndex`, `splash.ttlHours`)
- [x] `.env.example` documentado
- [x] Estructura `src/{styles,layouts,components,pages,i18n,content}` + `BaseLayout.astro`
- [x] Verificado: `pnpm check` (0 errores/warnings/hints) y `pnpm build`; `/` y `/en` responden 200 con su `lang`

## Fase 2 — Maquetación con contenido de ejemplo _(prioridad actual del cliente)_

- [x] 2.1 `content/types.ts` + `content/mock.ts` (12 proyectos en el menú, ficha completa de Metiche Lab, 1 noticia) + `content/index.ts`
- [~] 2.2 Fuentes: Ortica `.otf` (de `_privado/fuentes/`) → `.woff2` con subset ✅; comparar Figtree y Nunito Sans contra Avenir ✅ (Figtree); `tokens.css` + `global.css` ✅; **falta:** logo SVG con texto en trazos (Avenir + Ortica) y el `OFL.txt` oficial de Ortica
  - Logo: en `_privado/logo/` solo hay PNG cuadrados de 2254 px (formato Instagram), no aptos para la web. Pedidos al hermano en SVG/PDF, recortados, con texto en contornos y el monograma "TT" aparte. Al llegar: comparar lado a lado contra el texto actual (1440 y 390 px) y cambiar solo el interior de `web/src/components/Logo.astro`.
- [x] 2.3 Layouts: `BaseLayout` (head, SEO base, idioma) y `SiteLayout` (logo, nav, banda superior, pie)
- [x] 2.4 Portada `/` (con expiración, DESIGN.md §4.1) e `/inicio`; `Logo.astro` con placeholder
- [x] 2.5 Nav en acordeón (estados de DESIGN.md §4.3) + su versión celular: botón "Menú" y nav a pantalla completa (§5)
- **Desde 2.5, cada subfase se revisa también a 390 px** (captura móvil además de 1440 px); 2.9 queda como repaso final.
- [x] 2.6 Ficha de proyecto: dos paneles con scroll independiente + cambio Texto/Planos en el panel derecho + cursor-etiqueta (§4.4)
  - Celular: el encabezado va en una segunda línea de la banda (DECISIONS.md). Componentes `Entry*` listos para reusar en la ficha de noticia (2.7).
- [x] 2.7 Noticias (lista + ficha con el mismo componente), Taller, Contacto
  - `/proyectos` y `/noticias` (+ EN) como páginas de sección (acordeón abierto, centro en blanco; en celular la nav en la página, como Inicio). `NewsView`, `StudioView`, `ContactView`.
  - Pendiente con contenido real: `News.externalUrl` y `relatedProject` existen en el modelo pero la ficha aún no los muestra (definir con el cliente dónde van).
- [x] 2.7c Nav: animación del acordeón y scroll de la lista
  - Hecho: `@view-transition` en `global.css`, nombres por sección en `SiteNav`, nav `sticky` en escritorio, scroll guardado en `sessionStorage`. 12 proyectos de relleno (036–051) en `mock.ts`, marcados para quitar con contenido real. **Falta:** que el usuario pruebe el ritmo de la animación en Chrome/Safari reales.
  - Animación entre páginas con View Transitions nativas (`@view-transition { navigation: auto }` + `view-transition-name` por sección; sin dependencias ni router de Astro). Las secciones se deslizan a su lugar y la lista aparece; sin animación en navegadores sin soporte y con `prefers-reduced-motion`.
  - Solo la lista abierta hace scroll (sin barra visible); las secciones de abajo se quedan fijas. JS mínimo para llevar a la vista el elemento activo si está abajo.
  - Para probar: proyectos de ejemplo extra en `mock.ts` (solo mock). **Los números se quedan como los del taller** (016, 018…): no son consecutivos a propósito (decisión del usuario, 2026-12-09).
- [x] 2.7b Índice como propuesta desechable detrás de `features.projectIndex` (DESIGN.md §4.4b)
  - `/proyectos/indice` · `/en/projects/list`; tabla en la columna derecha, miniatura en la central (CSS, sin JS). **Falta:** presentarlo al cliente (aceptar o borrar; ARQUITECTURA.md §3f lista los archivos).
- [ ] 2.8 Rutas EN + selector de idioma + textos de interfaz en `i18n/`
- [ ] 2.9 Celular (DESIGN.md §5)
- [ ] 2.10 Revisión contra la maqueta con el cliente; ajustar tokens

## Fase 3 — Portal admin (`studio/`, Sanity)

- [ ] Crear proyecto en Sanity con la cuenta del usuario; `pnpm create sanity` en `studio/`
- [ ] Objetos: `localizedString`, `localizedText`, `galleryImage` (imagen, tipo foto/plano, pie, alt), `credit`
- [ ] Documentos: `project`, `news`, `studioPage` (único), `siteSettings` (único), que reflejen `web/src/content/types.ts`
- [ ] Menú en español (`structure.ts`), orden por número, vista previa
- [ ] Validaciones según los criterios (dimensión mínima, peso, alt obligatorio)
- [ ] Invitar al hermano como editor

## Fase 4 — Conexión sitio ↔ Sanity

- [ ] `lib/sanity/{client,queries,image}.ts`; `content/index.ts` lee de Sanity
- [ ] Imágenes responsivas desde el CDN de Sanity (`srcset`, WebP/AVIF automático, lazy)
- [ ] `getStaticPaths` para proyectos y noticias; respaldo al español
- [ ] Retirar el mock o dejarlo solo para pruebas

## Fase 5 — Deploy

- [ ] Cloudflare Pages conectado a GitHub (build `pnpm build`, salida `web/dist`)
- [ ] Variables de entorno en Cloudflare
- [ ] Deploy hook + webhook de Sanity al publicar/borrar
- [ ] `sanity deploy` (Studio) + redirección `/admin`
- [ ] Prueba de punta a punta: publicar → rebuild → visible en ES/EN → borrar → desaparece

## Fase 6 — Dominio

- [ ] Comprar `tallartaller.com` (Cloudflare Registrar) con la cuenta del usuario
- [ ] DNS + dominio personalizado en Pages + HTTPS + redirección `www`
- [ ] (Opcional) Cloudflare Email Routing → Gmail

## Fase 7 — Pulido y lanzamiento

- [ ] SEO: meta, Open Graph, `sitemap`, `hreflang`, `robots.txt`
- [ ] Favicon con el monograma "TT"
- [ ] Auditoría de accesibilidad + Lighthouse ≥ 95 (escritorio y celular)
- [ ] Cloudflare Web Analytics
- [ ] Decisión final sobre Avenir (licencia web o alternativa)
- [ ] Carga del contenido real
- [ ] Detalles finos "premium" sin saturar (pedido del usuario, 2026-12-09): transiciones entre páginas, hovers y animaciones sutiles que refuercen la identidad de Tallar Taller sin robar atención; respetar `prefers-reduced-motion`. Proponer opciones y validarlas con el cliente antes de implementarlas.
  - **Retomar la animación del acordeón (2.7c)**: al usuario no le termina de parecer _smooth_; el paso a bold se nota como un brinco. Ideas a probar lado a lado: fundir el peso (regular → bold) sin estirar la foto, en vez del cambio instantáneo; que la lista se deslice junto con su título en lugar de aparecer después; probar otra duración y curva (`--duration-nav`, `--ease-nav`). Ver ARQUITECTURA.md §View Transitions.
- [ ] `docs/GUIA-ADMIN.md` + capacitación al hermano

---

## Pendientes sueltos

- Respuestas a las preguntas abiertas de `docs/DESIGN.md` §8.
- ✅ Fuentes en `_privado/fuentes/` (Ortica Light/Bold `.otf`; Avenir LT Std y `.ttc` de macOS, solo para el logo). Falta: archivo del logo → `_privado/logo/`.
- Fase 2: descargar el texto de la licencia OFL de Ortica (Collletttivo) y guardarlo junto a los `.woff2`; las `.otf` no traen la licencia incrustada.
- Fotos y planos reales de Metiche Lab: por ahora se usan imágenes temporales.
- ~~2.6: el selector ES/EN (abajo a la derecha, en la fila de contenido) puede encimarse con el panel de texto de la ficha; reservarle espacio al final del panel.~~ Hecho: el panel derecho termina `2 × --nav-step` antes del fondo.
- 2.10: confirmar con la maqueta el tamaño del pie de la portada (hoy `--fs-nav`) y la alineación de base entre la nav y ES/EN.
- Confirmar con el cliente: en celular, `/inicio` muestra la nav en la página (sin botón "Menú").
- Fase 5/7: medir en el sitio publicado cuánto tarda en empezar la animación de la nav (en local la página nueva está lista en ~50–90 ms). Si se nota la espera, precargar con Speculation Rules nativas (`<script type="speculationrules">`, sin dependencias); ojo: el script de scroll de `SiteNav` tendría que leer `sessionStorage` al activarse la página (`pagereveal`), no al precargarla.
- Preguntar al cliente dónde se usa la variante "Taller de Arquitectura" del logo (no aparece en la maqueta). `_privado/logo/TT_Tallar Taller_Texto (1).png` parece duplicado del archivo sin "(1)".
