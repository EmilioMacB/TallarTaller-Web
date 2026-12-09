// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://tallartaller.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /proyectos.html en vez de /proyectos/index.html: URLs sin barra final.
    format: 'file',
  },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      // Español en la raíz (/proyectos), inglés con prefijo (/en/projects).
      prefixDefaultLocale: false,
    },
  },
});
