# CONTENT-MODEL.md — Modelo de contenido

Fuente de verdad en código: `web/src/content/types.ts` (Fase 2). Los esquemas de Sanity (Fase 3) lo reflejan campo por campo. Si cambias uno, cambia el otro y este archivo.

`L<T>` = campo bilingüe `{ es: T; en?: T }` (si falta `en`, se usa `es`).

## Project (`project`)

| Campo            | Tipo                                   | Notas                                                                      |
| ---------------- | -------------------------------------- | -------------------------------------------------------------------------- |
| `number`         | number                                 | Ej. 18 → se muestra `018`. Ordena la lista. Único.                         |
| `name`           | string                                 | "Metiche Lab." (los nombres propios no se traducen)                        |
| `slug`           | string                                 | Generado del nombre: `metiche-lab`. Igual en ES y EN.                      |
| `years`          | `{ start: number; end?: number }`      | "2023-2024"; sin `end` → "2023"                                            |
| `location`       | L<string>                              | "Guadalajara, México."                                                     |
| `type`           | L<string>?                             | "Rehabilitación", "Vivienda"… Solo lo usa el Índice (propuesta desechable) |
| `summary`        | L<string>                              | Entrada / primera línea del texto                                          |
| `body`           | L<rich text simple>                    | Párrafos, itálicas, enlaces. Sin títulos.                                  |
| `credits`        | `{ role: L<string>; names: string }[]` | Equipo, Construcción, Fotografías… ordenable                               |
| `photos`         | `GalleryImage[]`                       | Panel central                                                              |
| `drawings`       | `GalleryImage[]`                       | Planos: panel derecho al hacer clic. Puede estar vacío.                    |
| `cover`          | GalleryImage                           | Para Índice / redes sociales                                               |
| `seoDescription` | L<string>?                             | Opcional; si falta, se usa `summary`                                       |

## GalleryImage

| Campo     | Tipo       | Notas                                                                          |
| --------- | ---------- | ------------------------------------------------------------------------------ |
| `image`   | imagen     | Fotos ≥ 2400 px por el lado largo; planos ≥ 3000 px (hasta 4000), fondo blanco |
| `alt`     | L<string>  | Obligatorio                                                                    |
| `caption` | L<string>? | Ej. "Planta baja" / "Ground floor"                                             |

## News (`news`)

Comparte con Project `slug`, `summary`, `body`, `credits`, `photos`, `drawings`, `cover`, `seoDescription?` y `location` (aquí opcional). En lugar de `number`, `name`, `years` y `type` tiene `title: L<string>`, `date: string (ISO, "2025-10-15")`, `externalUrl?` y `relatedProject?` (slug). Se ordena por fecha, la más nueva primero.

## Texto enriquecido simple (`RichText`)

Lista de párrafos; cada párrafo es una lista de fragmentos `{ text; italic?; href? }`. Es un subconjunto de Portable Text (Sanity), para que la Fase 4 solo tenga que convertir.

## Imagen

En la Fase 2, `GalleryImage.image` es una imagen local importada (`ImageMetadata` de Astro). Se revisa en la Fase 4.

## StudioPage (`studioPage`, único) — página Taller

`title: L<string>`, `body: L<rich text simple>`.

## SiteSettings (`siteSettings`, único)

`email`, `instagram` (usuario), `location: L<string>`, `tagline: L<string>` ("Taller de Arquitectura"), `seo: { title, description: L<string>, image }`.
