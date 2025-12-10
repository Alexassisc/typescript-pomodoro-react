import { useEffect, useRef } from 'react';

export function useInterval(callback: () => void, delay: number | null): void {
  const savedCallback = useRef<() => void>();

  // Guarda o callback mais recente
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Configura o intervalo
  useEffect(() => {
    if (delay === null) return; // se delay = null, não roda

    const tick = (): void => {
      if (savedCallback.current) {
        savedCallback.current();
      }
    };

    const id = setInterval(tick, delay);

    // Cleanup
    return (): void => {
      clearInterval(id);
    };
  }, [delay]);
}
