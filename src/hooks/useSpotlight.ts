import { PointerEvent, useCallback } from 'react';

/**
 * Updates CSS `--spot-x` and `--spot-y` coordinates relative to the hovered surface
 * without causing React re-renders during pointer movement.
 */
export function useSpotlight() {
  const onPointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  }, []);

  return { onPointerMove };
}
