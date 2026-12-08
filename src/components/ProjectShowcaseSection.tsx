import { PointerEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronDown, ExternalLink, Github, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';
import ProjectDepthDeck from './ProjectDepthDeck';

interface ProjectShowcaseSectionProps {
  onSelectCaseStudy: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

export default function ProjectShowcaseSection({
  onSelectCaseStudy,
  reducedMotion,
}: ProjectShowcaseSectionProps) {
  const [filter, setFilter] = useState<'All' | 'Full-Stack' | 'GenAI & RAG' | 'Frontend SPA'>('All');
  const projects = PORTFOLIO_DATA.projects.filter(
    (p) => filter === 'All' || p.category === filter
  );
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_DATA.projects[0].id);
  const [studioLayout, setStudioLayout] = useState<'split' | 'deck'>('split');
  const [viewMode, setViewMode] = useState<'plate' | 'screenshots' | 'architecture'>('screenshots');
  const [shotIndex, setShotIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageCardRef = useRef<HTMLDivElement>(null);
  const { onPointerMove: onSpotlightMove } = useSpotlight();

  const handleStageMove = (e: PointerEvent<HTMLDivElement>) => {
    onSpotlightMove(e);
    if (reducedMotion || !stageCardRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    stageCardRef.current.style.transform = `perspective(1200px) rotateY(${(nx * 3.2).toFixed(2)}deg) rotateX(${(-ny * 2.6).toFixed(2)}deg)`;
  };

  const handleStageLeave = () => {
    if (!stageCardRef.current) return;
    stageCardRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
  };

  const activeProject =
    projects.find((p) => p.id === activeId) || projects[0] || PORTFOLIO_DATA.projects[0];

  useEffect(() => {
    setShotIndex(0);
  }, [activeProject.id]);

  useEffect(() => {
    if (!stageRef.current || reducedMotion) return;
    gsap.fromTo(
      stageRef.current,
      { clipPath: 'inset(6% 0% 6% 0% round 16px)', opacity: 0.72 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 16px)',
        opacity: 1,
        duration: 0.65,
        ease: 'power3.out',
      }
    );
  }, [activeProject.id, viewMode, shotIndex, reducedMotion]);

  const activeShot =
    activeProject.screenshots[shotIndex] || activeProject.screenshots[0];

  const categories: Array<'All' | 'Full-Stack' | 'GenAI & RAG' | 'Frontend SPA'> = [
    'All',
    'Full-Stack',
    'GenAI & RAG',
    'Frontend SPA',
  ];

  return (
    <section
      id="projects"
      className="relative bg-[#F6F3EC] text-[#181C19] py-20 sm:py-28 border-b border-[#181C19]/12"
    >
      <div className="section-container">
        {/* Studio Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#181C19]/12">
          <div>
            <div className="micro-kicker text-[#9C7B52] mb-2">
              CH. 04 // SELECTED ENGINEERING WORK ({PORTFOLIO_DATA.projects.length} VERIFIED PROJECTS)
            </div>
            <h2 className="display-serif-xl text-[#181C19]">
              Project <span className="italic text-[#9C7B52]">Studio</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    const next = PORTFOLIO_DATA.projects.find(
                      (p) => cat === 'All' || p.category === cat
                    );
                    if (next) setActiveId(next.id);
                  }}
                  className={`px-4 py-2 rounded-full micro-kicker text-[11px] border transition-all ${
                    selected
                      ? 'bg-[#181C19] text-[#F6F3EC] border-[#181C19]'
                      : 'bg-white/75 text-[#181C19] border-[#9C7B52]/35 hover:border-[#181C19]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            <div className="hidden lg:inline-flex items-center ml-2 p-1 rounded-full border border-[#9C7B52]/35 bg-white/70">
              <button
                type="button"
                onClick={() => setStudioLayout('split')}
                className={`px-3 py-1 rounded-full micro-kicker text-[10px] transition-colors ${
                  studioLayout === 'split'
                    ? 'bg-[#9C7B52] text-white'
                    : 'text-[#58534A] hover:text-[#181C19]'
                }`}
              >
                SPLIT STUDIO
              </button>
              <button
                type="button"
                onClick={() => setStudioLayout('deck')}
                className={`px-3 py-1 rounded-full micro-kicker text-[10px] transition-colors ${
                  studioLayout === 'deck'
                    ? 'bg-[#9C7B52] text-white'
                    : 'text-[#58534A] hover:text-[#181C19]'
                }`}
              >
                3D DEPTH DECK
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 3D Perspective Depth Carousel OR 50/50 Belgrade-Inspired Split Studio */}
        {studioLayout === 'deck' ? (
          <ProjectDepthDeck
            projects={projects}
            activeId={activeProject.id}
            onSelectId={setActiveId}
            onSelectCaseStudy={onSelectCaseStudy}
            reducedMotion={reducedMotion}
          />
        ) : (
        <div className="hidden lg:grid grid-cols-12 gap-10 pt-10 items-start">
          {/* Left Selector List */}
          <div className="col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-[#181C19]/10">
              {projects.map((proj) => {
                const isActive = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    data-cursor-label={isActive ? 'ACTIVE' : 'SELECT'}
                    onClick={() => setActiveId(proj.id)}
                    className="w-full text-left py-3.5 flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                      <span
                        className={`w-[2.5px] h-8 transition-all duration-300 ${
                          isActive
                            ? 'bg-[#181C19] scale-y-100'
                            : 'bg-[#9C7B52]/55 scale-y-0 group-hover:scale-y-75'
                        }`}
                      />
                      <div>
                        <div
                          className={`font-serif text-3xl xl:text-[2.25rem] leading-none transition-colors duration-300 ${
                            isActive
                              ? 'italic text-[#181C19]'
                              : 'text-[#A2937A] group-hover:text-[#181C19]'
                          }`}
                        >
                          {proj.title}
                        </div>
                        <div className="micro-kicker text-[10px] text-[#7A7265] mt-1.5 flex items-center gap-2">
                          <span>{proj.num} · {proj.category}</span>
                          {proj.ownership !== 'Original Build' && (
                            <span className="px-2 py-0.5 rounded bg-[#EDE6D8] text-[#181C19]">
                              FORK CONTRIBUTION
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 transition-all duration-300 ${
                        isActive
                          ? 'text-[#181C19] opacity-100'
                          : 'opacity-0 -translate-x-1 group-hover:opacity-75 group-hover:translate-x-0 group-hover:text-[#9C7B52]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Project Bottom Summary & Action Bar */}
            <div className="mt-8 pt-6 border-t border-[#181C19]/15 space-y-4">
              <div className="flex items-center justify-between micro-kicker text-[10px] text-[#9C7B52]">
                <span>{activeProject.badge}</span>
                <span>{activeProject.ownership}</span>
              </div>
              <p className="text-sm text-[#36332E] leading-relaxed">
                {activeProject.summary}
              </p>
              {activeProject.provenanceNote && (
                <p className="text-xs text-[#58534A] bg-[#EDE6D8] p-3 rounded-xl border border-[#9C7B52]/30">
                  <strong className="text-[#181C19]">Attribution:</strong> {activeProject.provenanceNote}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-magnetic
                  onClick={() => onSelectCaseStudy(activeProject)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181C19] text-[#F6F3EC] micro-kicker text-[11px] hover:bg-[#242E25] transition-colors"
                >
                  <span>DEEP-DIVE CASE STUDY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#181C19]/30 hover:border-[#181C19] micro-kicker text-[11px] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" /> CODE
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#9C7B52] text-[#755A38] hover:bg-[#9C7B52] hover:text-white micro-kicker text-[11px] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> LIVE
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Authentic Visual Stage */}
          <div
            ref={stageCardRef}
            onPointerMove={handleStageMove}
            onPointerLeave={handleStageLeave}
            style={{ transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
            className="cursor-spotlight col-span-7 bg-[#121619] text-[#F6F3EC] rounded-2xl p-6 border border-[#181C19]/15 shadow-[0_30px_70px_rgba(24,28,25,0.18)] will-change-transform"
          >
            {/* Stage View Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F6F3EC]/12 mb-5">
              <div className="flex items-center gap-2">
                {(['screenshots', 'plate', 'architecture'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1.5 rounded-full micro-kicker text-[10px] border transition-colors ${
                      viewMode === mode
                        ? 'bg-[#C8A27A] text-[#0D1114] border-[#C8A27A]'
                        : 'border-[#F6F3EC]/20 text-[#C6BFB2] hover:border-[#F6F3EC]/50'
                    }`}
                  >
                    {mode === 'screenshots'
                      ? `AUTHENTIC SCREENS (${activeProject.screenshots.length})`
                      : mode === 'plate'
                      ? 'STUDIO PLATE'
                      : 'ARCHITECTURE FLOW'}
                  </button>
                ))}
              </div>
              <span className="micro-kicker text-[10px] text-[#C8A27A]">
                {activeProject.stack.slice(0, 4).join(' · ')}
              </span>
            </div>

            <div ref={stageRef} className="min-h-[430px] flex flex-col justify-between">
              {viewMode === 'plate' && (
                <figure className="space-y-3">
                  <button
                    type="button"
                    data-cursor-label="DEEP DIVE"
                    onClick={() => onSelectCaseStudy(activeProject)}
                    className="group/frame block w-full text-left rounded-xl overflow-hidden border border-[#F6F3EC]/15 hover:border-[#C8A27A]/60 bg-[#0D1114] transition-colors duration-300"
                  >
                    <img
                      src={activeProject.plateImage}
                      alt={`${activeProject.title} studio plate`}
                      className="w-full aspect-[16/10] object-cover transition-transform duration-700 ease-out group-hover/frame:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="text-xs text-[#C6BFB2]">
                    Art-directed multi-screen frame preserving authentic unaltered captures from {activeProject.title}.
                  </figcaption>
                </figure>
              )}

              {viewMode === 'screenshots' && activeShot && (
                <div className="space-y-4">
                  <button
                    type="button"
                    data-cursor-label="DEEP DIVE"
                    onClick={() => onSelectCaseStudy(activeProject)}
                    className="group/frame w-full rounded-xl overflow-hidden border border-[#F6F3EC]/15 hover:border-[#C8A27A]/60 bg-[#0A0D0F] flex items-center justify-center transition-colors duration-300"
                  >
                    <img
                      src={activeShot.src}
                      alt={activeShot.label}
                      className={`w-full transition-transform duration-700 ease-out group-hover/frame:scale-[1.025] ${
                        activeShot.kind === 'mobile'
                          ? 'h-[390px] object-contain py-3'
                          : 'aspect-[16/10] object-cover object-top'
                      }`}
                    />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#D6D0C4]">{activeShot.caption}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.screenshots.map((s, idx) => (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => setShotIndex(idx)}
                          className={`px-2.5 py-1 rounded-md micro-kicker text-[10px] border transition-colors ${
                            idx === shotIndex
                              ? 'bg-[#D7E26A] text-[#0D1114] border-[#D7E26A]'
                              : 'border-[#F6F3EC]/20 text-[#C6BFB2] hover:border-[#F6F3EC]/50'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {viewMode === 'architecture' && (
                <div className="space-y-4 py-2">
                  <div className="grid grid-cols-2 gap-4">
                    {activeProject.architectureSteps.map((step) => (
                      <div
                        key={step.step}
                        className="p-4 rounded-xl bg-[#1A2024] border border-[#C8A27A]/25"
                      >
                        <div className="micro-kicker text-[10px] text-[#D7E26A]">{step.step}</div>
                        <div className="font-serif text-2xl text-[#F6F3EC] mt-1">{step.title}</div>
                        <p className="text-xs text-[#C6BFB2] mt-1.5 leading-relaxed">{step.detail}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-[#1A2024]/70 border border-[#F6F3EC]/10">
                    <div className="micro-kicker text-[10px] text-[#C8A27A] mb-1.5 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" /> KEY ENGINEERING HIGHLIGHTS
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#E5E0D4]">
                      {activeProject.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        )}

        {/* Mobile & Tablet Clean Accordion View (Matching Reference Mobile Adaptation) */}
        <div className="lg:hidden divide-y divide-[#181C19]/15 pt-4">
          {projects.map((proj) => {
            const expanded = proj.id === activeProject.id;
            return (
              <div key={proj.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setActiveId(proj.id)}
                  className="w-full flex items-center justify-between text-left gap-3"
                >
                  <div>
                    <div className="micro-kicker text-[10px] text-[#9C7B52]">
                      {proj.num} · {proj.category} · {proj.ownership}
                    </div>
                    <div
                      className={`font-serif text-3xl mt-0.5 ${
                        expanded ? 'italic text-[#181C19]' : 'text-[#7A7265]'
                      }`}
                    >
                      {proj.title}
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-full border border-[#181C19]/25 flex items-center justify-center shrink-0">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {expanded && (
                  <div className="mt-4 space-y-4">
                    <div className="rounded-xl overflow-hidden border border-[#181C19]/15 bg-[#0D1114]">
                      <img
                        src={proj.screenshots[0]?.src || proj.plateImage}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full aspect-video object-cover object-top"
                      />
                    </div>
                    <p className="text-sm text-[#36332E] leading-relaxed">{proj.summary}</p>
                    {proj.provenanceNote && (
                      <p className="text-xs text-[#58534A] bg-[#EDE6D8] p-3 rounded-xl">
                        <strong>Attribution:</strong> {proj.provenanceNote}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectCaseStudy(proj)}
                        className="px-4 py-2 rounded-full bg-[#181C19] text-[#F6F3EC] micro-kicker text-[10px]"
                      >
                        CASE STUDY
                      </button>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-full border border-[#181C19]/30 micro-kicker text-[10px]"
                      >
                        GITHUB
                      </a>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-full border border-[#9C7B52] text-[#755A38] micro-kicker text-[10px]"
                        >
                          LIVE DEMO
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
