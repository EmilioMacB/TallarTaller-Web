import { defaultLang, languages, ui, type Lang, type UiKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/**
 * Ruta "limpia" de la página. Con `build.format: 'file'`, durante el build
 * `url.pathname` trae el archivo (`/index.html`, `/en/home.html`); en dev, no.
 */
export function getPathname(url: URL): string {
  return url.pathname.replace(/(\/index)?\.html$/, '') || '/';
}

/** Idioma a partir de la URL: `/en/...` → en; todo lo demás → es. */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = getPathname(url).split('/');
  return isLang(first) ? first : defaultLang;
}

/** Devuelve `t(key)` para el idioma dado, con respaldo al idioma por defecto. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}
