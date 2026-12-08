import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface FloatingPillNavProps {
  onNavigate: (sectionId: string) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export default function FloatingPillNav({
  onNavigate,
  reducedMotion,
  onToggleReducedMotion,
}: FloatingPillNavProps) {
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleLinkClick = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Centered Floating Pill Navbar (Belgrade Arbor signature silhouette) */}
      <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between gap-4 sm:gap-10 px-4 sm:px-6 py-2.5 rounded-full bg-[#191E1B]/85 backdrop-blur-xl border border-[#C8A27A]/30 shadow-[0_14px_40px_rgba(0,0,0,0.35)] text-[#F6F3EC] w-full max-w-[340px] sm:max-w-[540px]">
          <button
            type="button"
            data-magnetic
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex items-center gap-2.5 micro-kicker text-[#F6F3EC] hover:text-[#D7E26A] transition-colors py-1"
          >
            <span className="flex flex-col gap-[4px] w-4" aria-hidden="true">
              <span className={`h-[1.2px] bg-current transition-transform duration-300 ${open ? 'rotate-45 translate-y-[2.5px]' : ''}`} />
              <span className={`h-[1.2px] bg-current transition-transform duration-300 ${open ? '-rotate-45 -translate-y-[2.5px]' : ''}`} />
            </span>
            <span className="hidden sm:inline">{open ? 'CLOSE' : 'MENU'}</span>
          </button>

          <button
            type="button"
            data-magnetic
            onClick={() => handleLinkClick('hero')}
            aria-label="Scroll to top"
            className="font-serif text-xl sm:text-2xl tracking-tight text-[#C8A27A] hover:text-[#F6F3EC] transition-colors leading-none"
          >
            DS
          </button>

          <button
            type="button"
            data-magnetic
            onClick={() => handleLinkClick('contact')}
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A27A]/45 hover:border-[#D7E26A] hover:bg-[#D7E26A]/10 micro-kicker text-[11px] transition-all"
          >
            <span>INQUIRE</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C8A27A] group-hover:translate-x-0.5 group-hover:text-[#D7E26A] transition-all" />
          </button>
        </div>
      </header>

      {/* Centered Frosted-Glass Menu Modal Overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio chapter navigation"
          className="fixed inset-0 z-[55] bg-[#0D1114]/60 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#1A201D]/95 border border-[#C8A27A]/30 shadow-2xl p-6 sm:p-8 text-[#F6F3EC] flex flex-col items-center text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between mb-4">
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 micro-kicker text-[#C8A27A] hover:text-[#F6F3EC] transition-colors"
              >
                <X className="w-4 h-4" /> CLOSE
              </button>
              <span className="micro-kicker text-[#A8A195]">01 — 08</span>
            </div>

            <div className="font-serif italic text-2xl text-[#C8A27A] mb-6">
              Dipesh Singh
            </div>

            <nav className="flex flex-col gap-2 w-full">
              {PORTFOLIO_DATA.chapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleLinkClick(ch.id)}
                  className="group flex items-center justify-center gap-3 py-1.5 font-serif text-2xl sm:text-3xl text-[#F6F3EC]/90 hover:text-[#D7E26A] hover:italic transition-all"
                >
                  <span className="micro-kicker text-[10px] text-[#C8A27A]/70 group-hover:text-[#D7E26A]">
                    {ch.num}
                  </span>
                  <span>{ch.label}</span>
                </button>
              ))}
            </nav>

            <div className="mt-7 pt-5 border-t border-[#F6F3EC]/10 w-full flex flex-wrap items-center justify-center gap-4 micro-kicker text-[11px] text-[#A8A195]">
              <button
                type="button"
                onClick={onToggleReducedMotion}
                className="px-3 py-1 rounded-full border border-[#C8A27A]/40 text-[#C8A27A] hover:border-[#D7E26A] hover:text-[#D7E26A] transition-colors"
              >
                {reducedMotion ? 'MOTION: REDUCED' : 'MOTION: FULL 3D'}
              </button>
              <a
                href={PORTFOLIO_DATA.profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D7E26A] transition-colors"
              >
                RESUME PDF
              </a>
              <span>·</span>
              <a
                href={PORTFOLIO_DATA.profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D7E26A] transition-colors"
              >
                GITHUB
              </a>
              <span>·</span>
              <a
                href={PORTFOLIO_DATA.profile.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D7E26A] transition-colors"
              >
                LEETCODE
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
