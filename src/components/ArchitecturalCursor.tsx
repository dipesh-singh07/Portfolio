import { useEffect, useRef, useState } from 'react';

interface ArchitecturalCursorProps {
  reducedMotion: boolean;
}

type CursorMode = 'default' | 'interactive' | 'label';

/**
 * Precision blueprint reticle cursor for fine-pointer desktop devices.
 * Disabled automatically on touch devices or when reduced motion is active.
 */
export default function ArchitecturalCursor({ reducedMotion }: ArchitecturalCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let activeMagneticEl: HTMLElement | null = null;

    const resetMagnetic = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = '';
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const updateTargetState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode('default');
        setLabel('');
        if (activeMagneticEl) {
          resetMagnetic(activeMagneticEl);
          activeMagneticEl = null;
        }
        return;
      }

      const labeled = target.closest<HTMLElement>('[data-cursor-label]');
      if (labeled && labeled.dataset.cursorLabel) {
        setMode('label');
        setLabel(labeled.dataset.cursorLabel);
      } else if (target.closest('a, button, [role="button"], [role="tab"], input, textarea, select')) {
        setMode('interactive');
        setLabel('');
      } else {
        setMode('default');
        setLabel('');
      }

      const nextMagnetic = target.closest<HTMLElement>('[data-magnetic]');
      if (activeMagneticEl && activeMagneticEl !== nextMagnetic) {
        resetMagnetic(activeMagneticEl);
      }
      activeMagneticEl = nextMagnetic;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      updateTargetState(e.target);

      if (activeMagneticEl) {
        const rect = activeMagneticEl.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1);
        const pullX = Math.max(-6, Math.min(6, relX * 14));
        const pullY = Math.max(-5, Math.min(5, relY * 12));
        activeMagneticEl.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      setVisible(false);
      resetMagnetic(activeMagneticEl);
      activeMagneticEl = null;
    };

    const onPointerDown = () => {
      if (ringRef.current) {
        ringRef.current.dataset.pressed = 'true';
      }
    };

    const onPointerUp = () => {
      if (ringRef.current) {
        delete ringRef.current.dataset.pressed;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      resetMagnetic(activeMagneticEl);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`arch-cursor-ring fixed top-0 left-0 z-[90] pointer-events-none transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        data-mode={mode}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out flex items-center justify-center ${
            mode === 'label'
              ? 'px-3 py-1 rounded-full bg-[#0D1114]/92 border border-[#D7E26A]/85 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md'
              : mode === 'interactive'
              ? 'w-11 h-11 rounded-full border border-[#D7E26A]/80 bg-[#D7E26A]/10'
              : 'w-8 h-8 rounded-full border border-[#C8A27A]/55'
          }`}
        >
          {mode === 'label' ? (
            <span className="micro-kicker text-[9px] text-[#D7E26A] whitespace-nowrap tracking-[0.14em]">
              {label}
            </span>
          ) : (
            <span className="sr-only" />
          )}
        </div>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[91] pointer-events-none transition-opacity duration-150 ${
          visible && mode !== 'label' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 ${
            mode === 'interactive' ? 'w-1.5 h-1.5 bg-[#D7E26A] scale-125' : 'w-1.5 h-1.5 bg-[#C8A27A]'
          }`}
        />
      </div>
    </>
  );
}
