import type { Lang } from './ui';

/**
 * Rutas por idioma. Los segmentos se traducen (/proyectos ↔ /en/projects),
 * así que el selector de idioma usa este mapa en vez de solo cambiar el prefijo.
 */
export const routes = {
  splash: { es: '/', en: '/en' },
  home: { es: '/inicio', en: '/en/home' },
  projects: { es: '/proyectos', en: '/en/projects' },
  // EN no es /en/projects/index: Cloudflare Pages lo serviría como /en/projects/.
  projectIndex: { es: '/proyectos/indice', en: '/en/projects/list' },
  news: { es: '/noticias', en: '/en/news' },
  studio: { es: '/taller', en: '/en/studio' },
  contact: { es: '/contacto', en: '/en/contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Ruta de una sección; con `slug`, la de una ficha dentro de ella (p. ej. un proyecto). */
export function getPath(key: RouteKey, lang: Lang, slug?: string): string {
  const base = routes[key][lang];
  return slug ? `${base}/${slug}` : base;
}

/** La misma página en cada idioma: alimenta el selector ES/EN y los `hreflang`. */
export type Alternates = Record<Lang, string>;

export function getAlternates(key: RouteKey, slug?: string): Alternates {
  return { es: getPath(key, 'es', slug), en: getPath(key, 'en', slug) };
}
