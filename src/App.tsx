import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import ArchitecturalCursor from './components/ArchitecturalCursor';
import FloatingPillNav from './components/FloatingPillNav';
import HeroSection from './components/HeroSection';
import ManifestoSection from './components/ManifestoSection';
import ProfileAndMapSection from './components/ProfileAndMapSection';
import ProjectShowcaseSection from './components/ProjectShowcaseSection';
import ProjectDeepDiveDrawer from './components/ProjectDeepDiveDrawer';
import GroundedAiSection from './components/GroundedAiSection';
import AerialStackSection from './components/AerialStackSection';
import LedgerSection from './components/LedgerSection';
import FooterSection from './components/FooterSection';
import { ProjectItem } from './data/portfolioData';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useWebGLCapability } from './hooks/useWebGLCapability';
import { scrollState } from './state/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const osReducedMotion = usePrefersReducedMotion();
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const reducedMotion = motionOverride ?? osReducedMotion;
  const cap = useWebGLCapability();
  const [ready, setReady] = useState(reducedMotion);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      scrollState.pointerY = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Unified master clock: Lenis (desktop >= 1024px only) synced to gsap.ticker + ScrollTrigger.update
  useEffect(() => {
    if (reducedMotion || window.innerWidth < 1024) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { progress?: number; velocity?: number }) => {
      scrollState.progress = e.progress ?? 0;
      scrollState.velocity = e.velocity ?? 0;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Pause Lenis scroll while deep-dive drawer is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#0D1114] text-[#F6F3EC]">
      <ArchitecturalCursor reducedMotion={reducedMotion} />
      <Preloader reducedMotion={reducedMotion} onComplete={() => setReady(true)} />
      <FloatingPillNav
        onNavigate={scrollToSection}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setMotionOverride((prev) => !(prev ?? osReducedMotion))}
      />

      <main>
        <HeroSection
          cap={cap}
          reducedMotion={reducedMotion}
          ready={ready}
          onExploreWork={() => scrollToSection('projects')}
        />
        <ManifestoSection
          reducedMotion={reducedMotion}
          onExplore3D={() => scrollToSection('topology')}
        />
        <ProfileAndMapSection cap={cap} reducedMotion={reducedMotion} />
        <ProjectShowcaseSection
          onSelectCaseStudy={setSelectedProject}
          reducedMotion={reducedMotion}
        />
        <GroundedAiSection reducedMotion={reducedMotion} />
        <AerialStackSection cap={cap} reducedMotion={reducedMotion} />
        <LedgerSection />
      </main>

      <FooterSection onNavigate={scrollToSection} reducedMotion={reducedMotion} />

      <ProjectDeepDiveDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
