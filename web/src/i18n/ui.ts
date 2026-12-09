/** Textos fijos de la interfaz. El contenido editable (proyectos, noticias…) NO va aquí. */
export const languages = { es: 'ES', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    'site.tagline': 'Taller de Arquitectura',
    'site.location': 'Guadalajara, Jalisco. México.',
    'splash.enter': 'Entrar',
    'nav.projects': 'Proyectos',
    'nav.news': 'Noticias',
    'nav.studio': 'Taller',
    'nav.contact': 'Contacto',
    'nav.index': 'Índice',
  },
  en: {
    'site.tagline': 'Architecture Studio',
    'site.location': 'Guadalajara, Jalisco. Mexico.',
    'splash.enter': 'Enter',
    'nav.projects': 'Projects',
    'nav.news': 'News',
    'nav.studio': 'Studio',
    'nav.contact': 'Contact',
    'nav.index': 'Index',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
