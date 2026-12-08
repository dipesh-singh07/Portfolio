import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

interface ProjectDepthDeckProps {
  projects: ProjectItem[];
  activeId: string;
  onSelectId: (id: string) => void;
  onSelectCaseStudy: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

export default function ProjectDepthDeck({
  projects,
  activeId,
  onSelectId,
  onSelectCaseStudy,
  reducedMotion,
}: ProjectDepthDeckProps) {
  const { onPointerMove } = useSpotlight();
  const activeIdx = Math.max(
    0,
    projects.findIndex((p) => p.id === activeId)
  );
  const activeProject = projects[activeIdx] || projects[0];
  const total = projects.length;

  const stepBy = (delta: number) => {
    if (total === 0) return;
    const nextIdx = (activeIdx + delta + total) % total;
    onSelectId(projects[nextIdx].id);
  };

  return (
    <div className="hidden lg:block pt-10">
      {/* Centered 3D Perspective Stage (prev · center · next) */}
      <div
        className="relative h-[460px] w-full overflow-hidden"
        style={{ perspective: '1500px' }}
      >
        {projects.map((proj, idx) => {
          let offset = idx - activeIdx;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const abs = Math.abs(offset);
          if (abs > 2) return null;

          const isCenter = offset === 0;
          const isFlank = abs === 1;
          const shiftX = offset * 340;
          const translateZ = isCenter ? 0 : isFlank ? -130 : -260;
          const rotateY = reducedMotion ? 0 : offset * -14;
          const scale = isCenter ? 1 : isFlank ? 0.78 : 0.62;
          const opacity = isCenter ? 1 : isFlank ? 0.62 : 0;

          return (
            <button
              key={proj.id}
              type="button"
              onPointerMove={isCenter ? onPointerMove : undefined}
              data-cursor-label={isCenter ? 'DEEP DIVE' : 'FOCUS CARD'}
              tabIndex={abs <= 1 ? 0 : -1}
              aria-hidden={!isCenter && !isFlank}
              onClick={() => (isCenter ? onSelectCaseStudy(proj) : onSelectId(proj.id))}
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) translate3d(${shiftX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: isCenter ? 30 : isFlank ? 20 : 10,
                pointerEvents: abs <= 1 ? 'auto' : 'none',
                transition: reducedMotion
                  ? 'opacity 0.2s ease'
                  : 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
              }}
              className={`group cursor-spotlight absolute w-[540px] xl:w-[580px] rounded-2xl overflow-hidden flex flex-col text-left border shadow-[0_28px_70px_rgba(13,17,20,0.32)] bg-[#0D1114] ${
                isCenter
                  ? 'border-[#C8A27A]/70 hover:border-[#D7E26A]'
                  : 'border-[#181C19]/25 hover:opacity-85'
              }`}
            >
              {/* Unobstructed Authentic Plate Frame */}
              <div className="w-full aspect-[16/9] overflow-hidden bg-[#0A0D0F]">
                <img
                  src={proj.plateImage}
                  alt={proj.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Solid Obsidian Footer Bar (High Contrast, Never Clips CTA) */}
              <div className="w-full bg-[#0D1114] border-t border-[#C8A27A]/25 px-5 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="micro-kicker text-[10px] text-[#D7E26A] truncate">
                    {proj.num} · {proj.category} · {proj.ownership}
                  </div>
                  <div className="font-serif italic text-2xl xl:text-[1.75rem] text-[#F6F3EC] leading-tight mt-0.5 truncate">
                    {proj.title}
                  </div>
                </div>
                {isCenter && (
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D7E26A] text-[#0D1114] micro-kicker text-[10px] shrink-0 whitespace-nowrap">
                    <span>INSPECT</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Editorial Control Bar */}
      <div className="mt-6 pt-6 border-t border-[#181C19]/15 flex items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 micro-kicker text-[10px] text-[#9C7B52]">
            <span>{activeProject.badge}</span>
            <span>·</span>
            <span>{activeProject.stack.slice(0, 4).join(' · ')}</span>
          </div>
          <p className="mt-2 text-sm text-[#36332E] leading-relaxed">
            {activeProject.summary}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            data-magnetic
            aria-label="Previous project"
            onClick={() => stepBy(-1)}
            className="w-10 h-10 rounded-full border border-[#181C19]/25 hover:border-[#181C19] hover:bg-[#181C19] hover:text-[#F6F3EC] flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <span className="micro-kicker text-xs tabular-nums text-[#181C19] px-2">
            {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          <button
            type="button"
            data-magnetic
            aria-label="Next project"
            onClick={() => stepBy(1)}
            className="w-10 h-10 rounded-full border border-[#181C19]/25 hover:border-[#181C19] hover:bg-[#181C19] hover:text-[#F6F3EC] flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={activeProject.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#181C19]/30 hover:border-[#181C19] micro-kicker text-[10px] transition-colors"
          >
            <Github className="w-3.5 h-3.5" /> CODE
          </a>

          {activeProject.liveUrl && (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#181C19] text-[#F6F3EC] hover:bg-[#242E25] micro-kicker text-[10px] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> LIVE
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
