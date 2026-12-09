/**
 * Modelo de contenido: única fuente de verdad (docs/CONTENT-MODEL.md).
 * Los esquemas de Sanity (Fase 3) reflejan estos tipos campo por campo.
 */
import type { ImageMetadata } from 'astro';

/** Campo bilingüe. Si falta `en`, se muestra `es` (ver `localize()`). */
export interface L<T> {
  es: T;
  en?: T;
}

/**
 * Texto enriquecido simple: párrafos de fragmentos con itálica o enlace opcionales.
 * Es un subconjunto de Portable Text (Sanity), así la Fase 4 solo tiene que convertir.
 */
export interface Span {
  text: string;
  italic?: boolean;
  href?: string;
}
export type Paragraph = Span[];
export type RichText = Paragraph[];

export interface GalleryImage {
  /** Fase 2: imagen local importada. Fase 4: se revisa al conectar Sanity. */
  image: ImageMetadata;
  alt: L<string>;
  caption?: L<string>;
}

export interface Credit {
  role: L<string>;
  names: string;
}

/** Lo que comparten las fichas de proyecto y de noticia (mismo componente de dos paneles). */
interface Entry {
  slug: string;
  location?: L<string>;
  summary: L<string>;
  body: L<RichText>;
  credits: Credit[];
  photos: GalleryImage[];
  /** Planos: el panel derecho cambia a ellos al hacer clic. Puede estar vacío. */
  drawings: GalleryImage[];
  cover: GalleryImage;
  seoDescription?: L<string>;
}

export interface Project extends Entry {
  /** 18 → "018". Ordena la lista; único. */
  number: number;
  /** Los nombres propios no se traducen. */
  name: string;
  years: { start: number; end?: number };
  location: L<string>;
  /** Solo lo usa el Índice (propuesta desechable, DESIGN.md §4.4b). */
  type?: L<string>;
}

export interface News extends Entry {
  title: L<string>;
  /** Fecha ISO (`2025-03-14`). Ordena la lista: la más nueva primero. */
  date: string;
  externalUrl?: string;
  /** Slug del proyecto relacionado. */
  relatedProject?: string;
}

export interface StudioPage {
  title: L<string>;
  body: L<RichText>;
}

export interface SiteSettings {
  email: string;
  /** Usuario sin "@". */
  instagram: string;
  location: L<string>;
  tagline: L<string>;
  seo: { title: string; description: L<string>; image?: ImageMetadata };
}
