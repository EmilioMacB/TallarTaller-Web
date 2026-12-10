/**
 * Textos fijos de la interfaz. El contenido editable (proyectos, noticias, lema y
 * ubicación del taller…) NO va aquí: sale de `@/content` (getSiteSettings, etc.).
 */
export const languages = { es: 'ES', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    'splash.enter': 'Entrar',
    'nav.label': 'Principal',
    'nav.projects': 'Proyectos',
    'nav.news': 'Noticias',
    'nav.studio': 'Taller',
    'nav.contact': 'Contacto',
    'nav.index': 'Índice',
    'nav.open': 'Menú',
    'nav.close': 'Cerrar',
    'lang.label': 'Idioma',
    'a11y.skip': 'Saltar al contenido',
  },
  en: {
    'splash.enter': 'Enter',
    'nav.label': 'Main',
    'nav.projects': 'Projects',
    'nav.news': 'News',
    'nav.studio': 'Studio',
    'nav.contact': 'Contact',
    'nav.index': 'Index',
    'nav.open': 'Menu',
    'nav.close': 'Close',
    'lang.label': 'Language',
    'a11y.skip': 'Skip to content',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
