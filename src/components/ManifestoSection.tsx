import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

gsap.registerPlugin(ScrollTrigger);

interface ManifestoSectionProps {
  reducedMotion: boolean;
  onExplore3D: () => void;
}

export default function ManifestoSection({ reducedMotion, onExplore3D }: ManifestoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const { onPointerMove } = useSpotlight();

  const beats = PORTFOLIO_DATA.manifestoBeats;

  useEffect(() => {
    if (!sectionRef.current || !stageRef.current || !trackRef.current || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const totalBeats = beats.length;
      const ctx = gsap.context(() => {
        // Horizontal drift across the 4 editorial beats & polygonal plates
        gsap.to(trackRef.current, {
          xPercent: -((totalBeats - 1) / totalBeats) * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * 2.7}`,
            pin: stageRef.current,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(totalBeats - 1, Math.floor(self.progress * totalBeats));
              setActiveBeat(idx);
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
              }
            },
          },
        });

        // Subtle blur-to-sharp reveal on active manifesto tails
        gsap.utils.toArray<HTMLElement>('.manifesto-blur-tail').forEach((el) => {
          gsap.fromTo(
            el,
            { filter: 'blur(9px)', opacity: 0.25 },
            {
              filter: 'blur(0px)',
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'left 78%',
                end: 'left 45%',
                scrub: true,
                horizontal: false,
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.manifesto-mobile-card').forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 84%',
                once: true,
                onEnter: () => setActiveBeat(i),
              },
            }
          );
        });
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [beats.length, reducedMotion]);

  const current = beats[activeBeat] || beats[0];

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative bg-[#242E25] text-[#F4F1E8] overflow-hidden"
    >
      <div className="canopy-light-overlay absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Desktop Pinned Multi-Beat Stage */}
      <div ref={stageRef} className="hidden lg:flex flex-col justify-between min-h-screen py-24 relative z-10">
        <div className="section-container flex items-center justify-between">
          <div className="micro-kicker text-[#D7E26A]">
            CH. 02 // {current.kicker}
          </div>
          <div className="micro-kicker text-[#F4F1E8]/60">
            SCROLL TO EXPLORE ENGINEERING PILLARS
          </div>
        </div>

        {/* Horizontal 4-Beat Strip */}
        <div className="overflow-hidden w-full my-auto py-8">
          <div
            ref={trackRef}
            className="flex"
            style={{ width: `${beats.length * 100}%` }}
          >
            {beats.map((beat) => (
              <div
                key={beat.num}
                className="section-container grid grid-cols-12 gap-10 items-center"
                style={{ width: `${100 / beats.length}%` }}
              >
                {/* Left Editorial Blur-to-Sharp Copy */}
                <div className="col-span-5">
                  <div className="micro-kicker text-[#D7E26A] mb-4">{beat.kicker}</div>
                  <h2 className="display-serif-xl text-[#F4F1E8]">
                    {beat.headline}{' '}
                    <span className="manifesto-blur-tail italic text-[#D7E26A]/95 inline-block">
                      {beat.blurredTail}
                    </span>
                  </h2>
                  <p className="mt-6 text-base text-[#D7D2C5] leading-relaxed max-w-md">
                    {beat.body}
                  </p>
                </div>

                {/* Right Polygonal Drifting Authentic Project Screenshots */}
                <div className="col-span-7 relative h-[430px] flex items-center justify-end">
                  <figure
                    data-cursor-label="INSPECT"
                    onPointerMove={onPointerMove}
                    className="group cursor-spotlight relative w-[68%] aspect-[16/10] clip-poly-a bg-[#121713] shadow-[0_28px_70px_rgba(0,0,0,0.48)] overflow-hidden border border-[#C8A27A]/25 hover:border-[#D7E26A]/65 transition-colors duration-500"
                  >
                    <img
                      src={beat.primaryShot}
                      alt={beat.primaryLabel}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <figcaption className="absolute bottom-3 right-5 px-3 py-1 rounded-full bg-[#0D1114]/85 backdrop-blur-md micro-kicker text-[10px] text-[#D7E26A] transition-colors group-hover:bg-[#D7E26A] group-hover:text-[#0D1114]">
                      {beat.primaryLabel}
                    </figcaption>
                  </figure>

                  <figure
                    data-cursor-label="PREVIEW"
                    onPointerMove={onPointerMove}
                    className="group cursor-spotlight absolute left-4 bottom-2 w-[44%] aspect-[16/10] clip-poly-b bg-[#121713] shadow-[0_24px_55px_rgba(0,0,0,0.55)] overflow-hidden border border-[#F6F3EC]/20 hover:border-[#C8A27A]/70 transition-all duration-500 hover:-translate-y-1.5"
                  >
                    <img
                      src={beat.secondaryShot}
                      alt={beat.secondaryLabel}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <figcaption className="absolute bottom-2.5 left-4 px-2.5 py-0.5 rounded-full bg-[#0D1114]/85 backdrop-blur-md micro-kicker text-[9px] text-[#F6F3EC] transition-colors group-hover:text-[#D7E26A]">
                      {beat.secondaryLabel}
                    </figcaption>
                  </figure>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Progress Rule + Explore in 3D Pill */}
        <div className="section-container flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-56 h-[2px] bg-[#F4F1E8]/20 overflow-hidden">
              <div
                ref={progressFillRef}
                className="h-full bg-[#D7E26A] origin-left transition-transform duration-150"
                style={{ transform: 'scaleX(0.25)' }}
              />
            </div>
            <span className="micro-kicker tabular-nums text-[#D7E26A]">
              {current.num} — 0{beats.length}
            </span>
          </div>

          <button
            type="button"
            data-magnetic
            onClick={onExplore3D}
            className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#F4F1E8]/40 hover:border-[#D7E26A] hover:bg-[#D7E26A]/10 micro-kicker text-[11px] transition-all"
          >
            <span>EXPLORE 3D TOPOLOGY</span>
            <Box className="w-4 h-4 text-[#D7E26A] group-hover:rotate-12 transition-transform" />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Story Flow (Never Scroll-Trapped) */}
      <div className="lg:hidden section-container py-20 space-y-12 relative z-10">
        <div>
          <div className="micro-kicker text-[#D7E26A] mb-2">CH. 02 // ENGINEERING MANIFESTO</div>
          <h2 className="display-serif-xl text-[#F4F1E8]">
            Built like enduring <span className="italic text-[#D7E26A]">systems architecture.</span>
          </h2>
        </div>

        <div className="space-y-10">
          {beats.map((beat) => (
            <article
              key={beat.num}
              className="manifesto-mobile-card border-t border-[#F4F1E8]/15 pt-6 space-y-4"
            >
              <div className="micro-kicker text-[#D7E26A]">{beat.kicker}</div>
              <h3 className="font-serif text-3xl text-[#F4F1E8] leading-tight">
                {beat.headline} <span className="italic text-[#C8A27A]">{beat.blurredTail}</span>
              </h3>
              <p className="text-sm text-[#D7D2C5] leading-relaxed">{beat.body}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl overflow-hidden border border-[#F6F3EC]/15 bg-[#121713]">
                  <img src={beat.primaryShot} alt={beat.primaryLabel} loading="lazy" className="w-full aspect-video object-cover object-top" />
                  <div className="px-3 py-1.5 micro-kicker text-[10px] text-[#D7E26A]">{beat.primaryLabel}</div>
                </div>
                <div className="rounded-xl overflow-hidden border border-[#F6F3EC]/15 bg-[#121713]">
                  <img src={beat.secondaryShot} alt={beat.secondaryLabel} loading="lazy" className="w-full aspect-video object-cover object-top" />
                  <div className="px-3 py-1.5 micro-kicker text-[10px] text-[#F6F3EC]/80">{beat.secondaryLabel}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
