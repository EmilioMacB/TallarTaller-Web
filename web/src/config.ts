/** Ajustes globales del sitio que no dependen del contenido. */
export const config = {
  features: {
    /** Página "Índice" de proyectos: propuesta desechable (docs/DESIGN.md §4.4b). */
    projectIndex: true,
  },
  splash: {
    /** Horas antes de volver a mostrar la portada a quien ya dio "Entrar" (docs/DESIGN.md §4.1). */
    ttlHours: 6,
    storageKey: 'tt:splashSeenAt',
  },
} as const;
