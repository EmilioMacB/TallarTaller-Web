# DECISIONS.md — Registro de decisiones

Formato: fecha · decisión · por qué. Lo más nuevo, abajo. Si una decisión se revierte, se tacha y se agrega la nueva.

| Fecha | Decisión | Por qué |
|---|---|---|
| 2026-12-09 | Sitio en **Astro** estático + TS estricto + CSS nativo (sin Tailwind) | Casi no manda JS, es muy rápido y sobra para un portafolio de imágenes; el CSS simple cuadra con un diseño mínimo. |
| 2026-12-09 | Portal admin con **Sanity Studio** (plan gratuito) | Login, arrastrar y soltar, borradores; su CDN genera WebP/AVIF responsivos (lo que piden los criterios de exportación). Evita programar y mantener un admin propio. |
| 2026-12-09 | Publicar = webhook de Sanity → rebuild en el hosting | El sitio sigue 100 % estático; los cambios salen en ~1–2 min. |
| 2026-12-09 | Hosting en **Cloudflare Pages** | Gratis y permite uso comercial (el plan Hobby de Vercel no). |
| 2026-12-09 | Dominio **tallartaller.com** en Cloudflare Registrar | Precio de costo; dominio y DNS en el mismo lugar. |
| 2026-12-09 | Studio publicado con `sanity deploy` + redirección `/admin` | El admin no pesa en el sitio público. |
| 2026-12-09 | **ES + EN** desde el inicio; ES en la raíz, EN en `/en/`; respaldo al español | Agregar idiomas después cuesta mucho más. |
| 2026-12-09 | **Ortica** se usa (OFL). **Avenir**: los archivos locales (`.ttc` de macOS) no tienen licencia web → alternativa libre en desarrollo; decidir antes de lanzar | Evitar un problema de licencia sin frenar el trabajo. |
| 2026-12-09 | **pnpm** (nunca npm) | Más seguro (dependencias estrictas, scripts de instalación bloqueados) y más eficiente. |
| 2026-12-09 | Monorepo `web/` + `studio/` | Un solo repo y un solo pipeline de deploy. |
| 2026-12-09 | Todas las cuentas (GitHub, Sanity, Cloudflare) a nombre del **usuario**; después da acceso al hermano | Avanzar sin depender de terceros. |
| 2026-12-09 | Empezar con **contenido de ejemplo** (Metiche Lab) detrás de `web/src/content/index.ts` | El contenido real no está listo; cambiar a Sanity no tocará los componentes. |
| 2026-12-09 | Ficha de proyecto con **dos paneles de scroll independiente**; clic en el texto → planos | Pedido del cliente. Interpretación (cambia el panel derecho, como en la pág. 5) por confirmar. |
| 2026-12-09 | Logo = "Tallar" en Avenir + "Taller" en Ortica, servido como **SVG con texto en trazos** | Lo exige el cliente; el SVG evita servir el archivo de Avenir, que no tiene licencia web. |
| 2026-12-09 | `/inicio` queda en blanco: solo logo + nav | Look editorial pedido por el cliente. |
| 2026-12-09 | **Índice** = tabla (Nº, proyecto, año, ubicación, tipo) con miniatura al pasar el cursor, detrás de un interruptor (`features.projectIndex`) | Es una propuesta para el cliente: si no se queda, se borra sin tocar nada más. |
| 2026-12-09 | Portada con expiración: `localStorage` + `splash.ttlHours` (6 h); el refresh no la repite | Pedido del cliente: que no estorbe al refrescar, pero que reaparezca después de un rato. |
| 2026-12-09 | Confirmado: el panel derecho cambia de texto a planos; un cursor-etiqueta ("Ver planos") lo anuncia | Pedido del cliente. |
| 2026-12-09 | Selector ES/EN discreto abajo a la derecha | Pedido del cliente. |
| 2026-12-09 | Logo con placeholder de texto en `Logo.astro` hasta tener el final | Todavía no hay archivo del logo. |
| 2026-12-09 | Archivos de fuentes originales en `_privado/` (ignorado por git); al repo solo entra Ortica en `.woff2` | No publicar el Avenir con licencia de escritorio. |
