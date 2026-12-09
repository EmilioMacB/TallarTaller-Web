/**
 * Capa de datos: lo único que importan páginas y componentes.
 * Hoy lee `mock.ts`; en la Fase 4 estas mismas funciones consultarán Sanity,
 * por eso son asíncronas aunque el mock no lo necesite.
 */
import { news, projects, siteSettings, studioPage } from './mock';
import type { News, Project, SiteSettings, StudioPage } from './types';

export type * from './types';
export * from './format';

export async function getProjects(): Promise<Project[]> {
  return [...projects].sort((a, b) => a.number - b.number);
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

export async function getNews(): Promise<News[]> {
  return [...news].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNewsItem(slug: string): Promise<News | undefined> {
  return news.find((item) => item.slug === slug);
}

export async function getStudioPage(): Promise<StudioPage> {
  return studioPage;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettings;
}
