/** Funciones puras para mostrar contenido. No saben de dónde vienen los datos. */
import type { Lang } from '@/i18n/ui';
import type { L, Project } from './types';

/** Valor en el idioma pedido; si falta, el español. */
export function localize<T>(field: L<T>, lang: Lang): T {
  return field[lang] ?? field.es;
}

/** 18 → "018". */
export function formatProjectNumber(number: number): string {
  return String(number).padStart(3, '0');
}

/** { 2023, 2024 } → "2023-2024"; sin fin (o igual al inicio) → "2023". */
export function formatYears({ start, end }: Project['years']): string {
  return end && end !== start ? `${start}-${end}` : String(start);
}

/** "2025-10-15" → "15 de octubre de 2025" / "October 15, 2025". */
export function formatDate(iso: string, lang: Lang): string {
  // Mediodía UTC para que la zona horaria no mueva el día.
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T12:00:00Z`));
}
