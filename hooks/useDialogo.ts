import { useEffect, useRef } from 'react';

const enfocables = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea';

// Comportamiento comun de paneles: el foco queda dentro, Escape cierra y el fondo no se desplaza
export function useDialogo<T extends HTMLElement>(abierto: boolean, cerrar: () => void) {
  const panel = useRef<T>(null);
  const alCerrar = useRef(cerrar);

  useEffect(() => {
    alCerrar.current = cerrar;
  });

  useEffect(() => {
    if (!abierto) return;
    const anterior = document.activeElement as HTMLElement | null;
    const desplazamiento = document.body.style.overflow;
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') alCerrar.current();
      if (e.key !== 'Tab' || !panel.current) return;

      // Tab da la vuelta en vez de salir hacia la pagina de atras
      const items = [...panel.current.querySelectorAll<HTMLElement>(enfocables)];
      const actual = items.indexOf(document.activeElement as HTMLElement);
      const destino = e.shiftKey ? items.at(-1) : items[0];
      if (actual === -1 || actual === (e.shiftKey ? 0 : items.length - 1)) {
        e.preventDefault();
        destino?.focus();
      }
    };

    panel.current?.focus();
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', alPresionar);
    return () => {
      document.body.style.overflow = desplazamiento;
      document.removeEventListener('keydown', alPresionar);
      anterior?.focus();
    };
  }, [abierto]);

  return panel;
}
