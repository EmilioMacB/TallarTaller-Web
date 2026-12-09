# Tallar Taller — sitio web

Sitio del taller de arquitectura Tallar Taller (Guadalajara, Jalisco, México) y su portal de administración.

- **Sitio** (`web/`): Astro estático, ES/EN.
- **Admin** (`studio/`): Sanity Studio, donde se publican proyectos y noticias.
- **Hosting**: Cloudflare Pages · **Dominio**: tallartaller.com

## Requisitos

- Node 24+
- pnpm 11+ (usar siempre pnpm, nunca npm)

## Comandos

```bash
pnpm install   # instalar dependencias
pnpm dev       # servidor local → http://localhost:4321 (Ctrl+C para detener)
pnpm build     # build de producción → web/dist/
pnpm preview   # sirve web/dist/ para revisar la versión final
pnpm check     # tipos + lint + formato
pnpm format    # formatear con Prettier
```

## Documentación

- [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md): **cómo funciona el proyecto**, qué hace cada carpeta y cómo depurar
- [docs/PLAN.md](docs/PLAN.md): hoja de ruta por fases
- [docs/HANDOFF.md](docs/HANDOFF.md): estado actual y siguiente paso
- [docs/DESIGN.md](docs/DESIGN.md): especificación visual (la maqueta en texto)
- [docs/DECISIONS.md](docs/DECISIONS.md): decisiones técnicas
- [docs/referencias/](docs/referencias/): maqueta original, criterios de exportación de imágenes, logo
