import { useEffect, useRef } from 'react';
import { X, Github, ExternalLink, GitFork, ShieldCheck } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectDeepDiveDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDeepDiveDrawer({ project, onClose }: ProjectDeepDiveDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} engineering case study`}
      className="fixed inset-0 z-[70] bg-[#0D1114]/80 backdrop-blur-md flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#F6F3EC] text-[#181C19] h-full overflow-y-auto shadow-2xl border-l border-[#9C7B52]/30 p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#181C19]/15">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="micro-kicker text-[#9C7B52]">
                {project.num} // {project.category}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full micro-kicker text-[10px] border ${
                  project.ownership === 'Original Build'
                    ? 'bg-[#242E25] text-[#D7E26A] border-[#242E25]'
                    : 'bg-[#EDE6D8] text-[#181C19] border-[#9C7B52]/50'
                }`}
              >
                {project.ownership}
              </span>
            </div>
            <h3 className="display-serif-lg text-[#181C19]">{project.title}</h3>
            <p className="text-sm sm:text-base text-[#58534A] mt-1">{project.subtitle}</p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="p-2.5 rounded-full border border-[#181C19]/25 hover:bg-[#181C19] hover:text-[#F6F3EC] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Fork Provenance Callout (Explicit for GraphAI / BASIC-TUTOR) */}
        {project.provenanceNote && (
          <div className="mt-6 p-4 rounded-xl bg-[#EDE6D8] border border-[#9C7B52]/40 flex items-start gap-3">
            <GitFork className="w-4 h-4 text-[#9C7B52] mt-0.5 shrink-0" />
            <div className="text-xs sm:text-sm text-[#36332E] leading-relaxed">
              <strong className="font-semibold text-[#181C19] block mb-0.5">
                Repository Attribution &amp; Commit Provenance
              </strong>
              {project.provenanceNote}
            </div>
          </div>
        )}

        {/* Live Status Note (if cold-start or local demo note applies) */}
        {project.liveStatusNote && (
          <div className="mt-4 p-3.5 rounded-xl bg-white/75 border border-[#181C19]/15 flex items-start gap-2.5 text-xs text-[#45423B]">
            <ShieldCheck className="w-4 h-4 text-[#242E25] mt-0.5 shrink-0" />
            <span>{project.liveStatusNote}</span>
          </div>
        )}

        {/* Art-Directed Showcase Plate */}
        <div className="mt-6 rounded-2xl overflow-hidden border border-[#181C19]/15 bg-[#0D1114]">
          <img
            src={project.plateImage}
            alt={`${project.title} multi-viewport presentation`}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Problem vs Engineering Solution */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl bg-white/70 border border-[#181C19]/12">
            <div className="micro-kicker text-[10px] text-[#9C7B52] mb-2">THE PROBLEM</div>
            <p className="text-sm text-[#36332E] leading-relaxed">{project.problem}</p>
          </div>
          <div className="p-5 rounded-xl bg-[#242E25] text-[#F6F3EC]">
            <div className="micro-kicker text-[10px] text-[#D7E26A] mb-2">ARCHITECTURAL SOLUTION</div>
            <p className="text-sm text-[#E5E0D4] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* System Architecture Flow */}
        <div className="mt-7">
          <div className="micro-kicker text-[10px] text-[#9C7B52] mb-3">
            SYSTEM ARCHITECTURE PIPELINE
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.architectureSteps.map((step) => (
              <div
                key={step.step}
                className="p-4 rounded-xl bg-white/75 border border-[#9C7B52]/25"
              >
                <div className="micro-kicker text-[10px] text-[#9C7B52]">{step.step}</div>
                <div className="font-serif text-xl text-[#181C19] mt-0.5">{step.title}</div>
                <div className="text-xs text-[#58534A] mt-1 leading-relaxed">{step.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-7">
          <div className="micro-kicker text-[10px] text-[#9C7B52] mb-3">
            VERIFIED ENGINEERING HIGHLIGHTS
          </div>
          <ul className="space-y-2.5 text-sm text-[#36332E]">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#242E25] mt-2 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Authentic Screenshot Gallery */}
        {project.screenshots.length > 0 && (
          <div className="mt-8">
            <div className="micro-kicker text-[10px] text-[#9C7B52] mb-3">
              AUTHENTIC CAPTURED SCREENS ({project.screenshots.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="rounded-xl overflow-hidden border border-[#181C19]/15 bg-white"
                >
                  <img
                    src={shot.src}
                    alt={shot.label}
                    loading="lazy"
                    className={`w-full ${shot.kind === 'mobile' ? 'h-56 object-contain bg-[#131716] p-2' : 'aspect-video object-cover object-top'}`}
                  />
                  <figcaption className="p-3 border-t border-[#181C19]/10">
                    <div className="micro-kicker text-[10px] text-[#181C19]">{shot.label}</div>
                    <div className="text-xs text-[#58534A] mt-0.5">{shot.caption}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack + Links */}
        <div className="mt-8 pt-6 border-t border-[#181C19]/15 space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full border border-[#9C7B52]/35 bg-white/70 micro-kicker text-[10px] text-[#181C19]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181C19] text-[#F6F3EC] micro-kicker text-[11px] hover:bg-[#242E25] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>INSPECT REPOSITORY</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#181C19] text-[#181C19] micro-kicker text-[11px] hover:bg-[#181C19] hover:text-[#F6F3EC] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>OPEN LIVE DEPLOYMENT</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
