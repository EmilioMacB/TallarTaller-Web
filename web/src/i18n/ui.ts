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
    'entry.photos': 'Fotografías',
    'entry.view': 'Ver',
    'entry.text': 'Texto',
    'entry.drawings': 'Planos',
    'entry.showDrawings': 'Ver planos',
    'entry.showText': 'Ver texto',
    'contact.instagram': 'ig:',
    'index.number': 'Nº',
    'index.project': 'Proyecto',
    'index.years': 'Año',
    'index.location': 'Ubicación',
    'index.type': 'Tipo',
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
    'entry.photos': 'Photographs',
    'entry.view': 'View',
    'entry.text': 'Text',
    'entry.drawings': 'Drawings',
    'entry.showDrawings': 'View drawings',
    'entry.showText': 'View text',
    'contact.instagram': 'ig:',
    'index.number': 'No.',
    'index.project': 'Project',
    'index.years': 'Year',
    'index.location': 'Location',
    'index.type': 'Type',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
