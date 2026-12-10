/**
 * Ficha de proyecto/noticia (EntryPanels.astro): cambio Texto ↔ Planos y cursor-etiqueta.
 * El HTML ya funciona sin esto (se ven texto y planos seguidos); aquí solo se mejora.
 */
type View = 'text' | 'drawings';

const desktop = matchMedia('(min-width: 64rem)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

function isView(value: string | undefined): value is View {
  return value === 'text' || value === 'drawings';
}

function setup(entry: HTMLElement): void {
  const aside = entry.querySelector<HTMLElement>('[data-aside]');
  const buttons = [...entry.querySelectorAll<HTMLButtonElement>('button[data-show]')];
  const cursor = entry.querySelector<HTMLElement>('[data-cursor]');
  // Sin planos no hay botones: no hay nada que cambiar ni cursor especial.
  if (!aside || buttons.length === 0) return;

  const show = (view: View): void => {
    entry.dataset['view'] = view;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset['show'] === view));
    }
    if (cursor) {
      const next = view === 'text' ? 'labelDrawings' : 'labelText';
      cursor.textContent = cursor.dataset[next] ?? '';
    }
    // En escritorio el panel tiene su propio scroll: la vista nueva empieza arriba.
    if (desktop.matches) aside.scrollTop = 0;
  };

  for (const button of buttons) {
    button.addEventListener('click', (event) => {
      // El panel también escucha clics: este no debe contar dos veces.
      event.stopPropagation();
      if (isView(button.dataset['show'])) show(button.dataset['show']);
    });
  }

  // Escritorio: un clic en cualquier parte del panel cambia de vista, salvo que se esté
  // seleccionando texto o se haga clic en un enlace del cuerpo.
  aside.addEventListener('click', (event) => {
    if (!desktop.matches) return;
    if (event.target instanceof Element && event.target.closest('a')) return;
    if (getSelection()?.toString()) return;
    show(entry.dataset['view'] === 'text' ? 'drawings' : 'text');
  });

  if (cursor) {
    const move = (event: PointerEvent): void => {
      // Centrada en el puntero; transform no obliga al navegador a recalcular la página.
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
    };
    aside.addEventListener('pointerenter', (event) => {
      if (!desktop.matches || !finePointer.matches) return;
      move(event);
      cursor.dataset['visible'] = '';
    });
    aside.addEventListener('pointermove', move);
    aside.addEventListener('pointerleave', () => {
      delete cursor.dataset['visible'];
    });
  }

  entry.dataset['ready'] = '';
}

export function initEntryPanels(): void {
  document.querySelectorAll<HTMLElement>('[data-entry]').forEach(setup);
}
