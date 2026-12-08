import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AerialNetworkCanvas from '../three/AerialNetworkCanvas';
import PhysicsStackArena from './PhysicsStackArena';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { WebGLCapability } from '../hooks/useWebGLCapability';
import { useSpotlight } from '../hooks/useSpotlight';

gsap.registerPlugin(ScrollTrigger);

interface AerialStackSectionProps {
  cap: WebGLCapability;
  reducedMotion: boolean;
}

export default function AerialStackSection({ cap, reducedMotion }: AerialStackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const slitRef = useRef<HTMLDivElement>(null);
  const { onPointerMove } = useSpotlight();

  useEffect(() => {
    if (!sectionRef.current || !slitRef.current || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          slitRef.current,
          { clipPath: 'inset(0% 18% 0% 18% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 95%',
              end: 'top 52%',
              scrub: 1,
            },
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="panorama"
      ref={sectionRef}
      className="relative bg-[#F6F3EC] text-[#F6F3EC] pt-8 sm:pt-12"
    >
      <div
        ref={slitRef}
        className="relative min-h-[620px] sm:min-h-[700px] bg-[#0F1418] overflow-hidden py-20 sm:py-28 flex flex-col justify-between"
      >
        <AerialNetworkCanvas cap={cap} reducedMotion={reducedMotion} />

        <div className="section-container relative z-10 text-center max-w-4xl mx-auto">
          <div className="micro-kicker text-[#C8A27A] mb-3">
            CH. 06 // VIEW FROM ABOVE · TECHNICAL STACK
          </div>
          <h2 className="display-serif-xl text-[#F6F3EC]">
            Full-Stack &amp; AI <span className="italic text-[#C8A27A]">Panorama</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#C6BFB2] max-w-2xl mx-auto">
            Production-tested tools across systems programming, concurrency-safe backends, vector retrieval, and automated verification.
          </p>
        </div>

        <div className="section-container relative z-10 mt-12">
          <PhysicsStackArena reducedMotion={reducedMotion} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#F6F3EC]/15 bg-[#0D1114]/75 backdrop-blur-md">
            {PORTFOLIO_DATA.stackCategories.map((cat) => (
              <div
                key={cat.group}
                onPointerMove={onPointerMove}
                className="group cursor-spotlight p-6 border-r border-b border-[#F6F3EC]/15 flex flex-col justify-between transition-colors duration-300 hover:bg-[#141A1F]/85"
              >
                <div className="micro-kicker text-[11px] text-[#D7E26A] pb-3 border-b border-[#F6F3EC]/12 mb-4 flex items-center justify-between">
                  <span>{cat.group}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A27A]/40 group-hover:bg-[#D7E26A] transition-colors" />
                </div>
                <ul className="space-y-2.5 text-sm text-[#EDE7DA]">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="leading-snug transition-all duration-200 hover:text-[#D7E26A] hover:translate-x-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
