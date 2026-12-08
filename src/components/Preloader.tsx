import { useEffect, useState } from 'react';
import { scrollState } from '../state/scrollStore';

interface PreloaderProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

export default function Preloader({ reducedMotion, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      scrollState.preloaderMorph = 1;
      onComplete();
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current = Math.min(100, current + (current < 70 ? 11 : 7));
      setProgress(current);
      scrollState.preloaderMorph = current / 100;

      if (current >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setExiting(true);
          onComplete();
          window.setTimeout(() => setHidden(true), 680);
        }, 180);
      }
    }, 55);

    return () => window.clearInterval(timer);
  }, [reducedMotion, onComplete]);

  if (hidden) return null;

  return (
    <div
      data-preloader="true"
      aria-hidden={exiting}
      className={`fixed inset-0 z-[90] bg-[#F6F3EC] text-[#181C19] flex flex-col items-center justify-center px-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="blueprint-grid absolute inset-0 opacity-35 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full text-center">
        {/* Geometric Architectural Monogram Emblem */}
        <svg
          width="54"
          height="54"
          viewBox="0 0 54 54"
          fill="none"
          className="mb-7 text-[#9C7B52]"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="48" height="48" stroke="currentColor" strokeWidth="1.2" />
          <path d="M13 15V39H23C29.5 39 33 34.5 33 27C33 19.5 29.5 15 23 15H13Z" stroke="currentColor" strokeWidth="1.35" />
          <path d="M29 19C35.5 19 41 21 41 26C41 31 32 30 32 35C32 38.5 36.5 39.5 41.5 38.5" stroke="#181C19" strokeWidth="1.35" />
        </svg>

        <div className="micro-kicker text-[#9C7B52] mb-4">
          DIPESH SINGH · SYSTEMS &amp; AI ARCHIVE
        </div>

        {/* Hairline Progress Rule */}
        <div className="w-56 h-[1px] bg-[#181C19]/15 overflow-hidden mb-4">
          <div
            className="h-full bg-[#9C7B52] origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="font-serif text-3xl italic tabular-nums text-[#181C19]">
          {progress}%
        </div>
      </div>
    </div>
  );
}
