import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import HeroComputeBlueprintCanvas from '../three/HeroComputeBlueprintCanvas';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { WebGLCapability } from '../hooks/useWebGLCapability';
import { scrollState } from '../state/scrollStore';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  cap: WebGLCapability;
  reducedMotion: boolean;
  ready: boolean;
  onExploreWork: () => void;
}

export default function HeroSection({
  cap,
  reducedMotion,
  ready,
  onExploreWork,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (ready && titleRef.current && subRef.current) {
        gsap.fromTo(
          [subRef.current, titleRef.current],
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.14,
            ease: 'power3.out',
          }
        );
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollState.heroExitProgress = self.progress;
        },
      });

      if (titleRef.current) {
        gsap.to(titleRef.current, {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-[#0D1114] text-[#F6F3EC] flex flex-col justify-between overflow-hidden pt-28 sm:pt-32 pb-8 sm:pb-12"
    >
      {/* Left Blueprint Schematic Edge Gradient & Mobile Readability Scrim */}
      <div
        className="absolute inset-0 md:inset-y-0 md:right-auto md:w-[44%] bg-[#0D1114]/55 md:bg-transparent md:bg-gradient-to-r md:from-[#0D1114]/85 md:via-[#0D1114]/55 md:to-transparent pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Interactive 3D Blueprint-to-Compute Monolith */}
      <HeroComputeBlueprintCanvas cap={cap} reducedMotion={reducedMotion} />

      {/* Editorial Engineering Positioning (Left Rail) */}
      <div className="section-container relative z-10 my-auto">
        <div ref={subRef} className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C8A27A]/35 bg-[#0D1114]/80 backdrop-blur-md font-mono uppercase text-[9.5px] sm:text-[11px] tracking-[0.04em] sm:tracking-[0.14em] whitespace-nowrap text-[#C8A27A] mb-5 sm:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D7E26A] shrink-0" />
            <span>{PORTFOLIO_DATA.profile.availability}</span>
          </div>

          <h2 className="font-serif text-[2.1rem] sm:text-5xl lg:text-[3.35rem] leading-[1.06] tracking-tight text-[#F6F3EC]">
            Transactional Backends.{' '}
            <span className="italic text-[#C8A27A]">Zero-Hallucination</span>{' '}
            Generative AI.
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#D6D0C4] leading-relaxed max-w-lg">
            Engineering concurrency-safe Node.js, Express 5, and MongoDB ACID systems alongside grounded LangChain + ChromaDB RAG pipelines—backed by 26 merged open-source PRs and 204+ LeetCode solutions.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              data-magnetic
              onClick={onExploreWork}
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#C8A27A] text-[#0D1114] font-medium text-xs sm:text-sm tracking-wide hover:bg-[#D7E26A] transition-colors"
            >
              <span>Inspect Engineering Work</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <a
              data-magnetic
              href={PORTFOLIO_DATA.profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-full border border-[#F6F3EC]/35 bg-[#0D1114]/60 backdrop-blur-sm hover:border-[#D7E26A] hover:text-[#D7E26A] micro-kicker text-[11px] text-[#F6F3EC] transition-colors"
            >
              RESUME PDF
            </a>
          </div>
        </div>
      </div>

      {/* Oversized Rising Brand Display Serif */}
      <div className="section-container relative z-10 overflow-hidden pt-6">
        <div className="micro-kicker text-[#C8A27A]/90 mb-2">
          CH. 01 // SYSTEMS &amp; APPLIED AI
        </div>
        <h1
          ref={titleRef}
          className="display-serif-hero uppercase text-[#C8A27A] select-none"
        >
          DIPESH SINGH
        </h1>
      </div>
    </section>
  );
}
