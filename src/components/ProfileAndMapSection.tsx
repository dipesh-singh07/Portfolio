import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import SystemsTopologyMapCanvas from '../three/SystemsTopologyMapCanvas';
import { WebGLCapability } from '../hooks/useWebGLCapability';
import { useSpotlight } from '../hooks/useSpotlight';

interface ProfileAndMapSectionProps {
  cap: WebGLCapability;
  reducedMotion: boolean;
}

export default function ProfileAndMapSection({ cap, reducedMotion }: ProfileAndMapSectionProps) {
  const nodes = PORTFOLIO_DATA.systemTopologyNodes;
  const [activeId, setActiveId] = useState(nodes[0].id);
  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];
  const edu = PORTFOLIO_DATA.profile.education;
  const { onPointerMove } = useSpotlight();

  return (
    <section
      id="topology"
      className="relative bg-[#F6F3EC] text-[#181C19] py-20 sm:py-28 border-b border-[#181C19]/12"
    >
      <div className="section-container">
        {/* Top Row: Authentic Developer Identity & Academic Foundation */}
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center pb-16 sm:pb-20 border-b border-[#181C19]/12">
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <div
              data-cursor-label="GHAZIABAD · IN"
              className="group relative rounded-2xl overflow-hidden border border-[#9C7B52]/35 bg-[#EDE7DA] shadow-[0_20px_50px_rgba(24,28,25,0.12)] max-w-[280px] transition-all duration-500 hover:-translate-y-1 hover:border-[#9C7B52]/75"
            >
              <img
                src={PORTFOLIO_DATA.profile.portraitUrl}
                alt="Dipesh Singh portrait"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div className="px-4 py-2.5 bg-[#F6F3EC]/95 border-t border-[#9C7B52]/20 micro-kicker text-[10px] text-[#686258] flex justify-between">
                <span>GHAZIABAD, IN</span>
                <span>B.TECH ’29</span>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8 lg:col-span-9 space-y-5">
            <div className="micro-kicker text-[#9C7B52]">CH. 03 // ENGINEER PROFILE &amp; EDUCATION</div>
            <h2 className="display-serif-xl text-[#181C19]">
              Dipesh Singh — <span className="italic text-[#9C7B52]">Systems-minded</span> Full-Stack &amp; AI Builder.
            </h2>
            <p className="text-base sm:text-lg text-[#45423B] leading-relaxed max-w-3xl">
              Computer Science &amp; Engineering (AI &amp; ML) undergraduate at{' '}
              <strong className="font-semibold text-[#181C19]">{edu.institution}</strong>{' '}
              ({edu.graduation} · CGPA {edu.cgpa}). Focused on transactional REST/MongoDB architectures, zero-hallucination RAG evaluation, and testable full-stack engineering.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 micro-kicker text-[11px]">
              <span className="px-3.5 py-1.5 rounded-full border border-[#181C19]/20 bg-white/60">
                CGPA {edu.cgpa}
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-[#181C19]/20 bg-white/60">
                CLASS XII: {edu.classXII} · CLASS X: {edu.classX}
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-[#242E25]/30 bg-[#242E25] text-[#D7E26A]">
                26 MERGED OSS PRS · 204+ LEETCODE
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row: Meaningful Interactive 3D Systems Topology Matrix */}
        <div className="pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="micro-kicker text-[#9C7B52] mb-2">
                INTERACTIVE 3D SYSTEMS TOPOLOGY MATRIX
              </div>
              <h3 className="display-serif-lg text-[#181C19]">
                How my stack connects in <span className="italic text-[#9C7B52]">production.</span>
              </h3>
            </div>
            <p className="text-sm text-[#58534A] max-w-md">
              Click any 3D subsystem node on the isometric grid—or use the selector pills below—to inspect request flows, locking guarantees, and real project usage.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-6 lg:gap-10 items-stretch">
            {/* Left Dynamic Telemetry Panel */}
            <div
              onPointerMove={onPointerMove}
              className="cursor-spotlight col-span-12 lg:col-span-5 bg-white/80 backdrop-blur-sm rounded-2xl border border-[#9C7B52]/30 hover:border-[#9C7B52]/70 p-6 sm:p-8 flex flex-col justify-between shadow-sm transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between micro-kicker text-[#9C7B52] mb-3">
                  <span>{activeNode.code}</span>
                  <span>{activeNode.connectedTo.length} CONNECTED EDGES</span>
                </div>

                <h4 className="font-serif italic text-3xl sm:text-4xl text-[#181C19]">
                  {activeNode.title}
                </h4>
                <div className="micro-kicker text-[11px] text-[#58534A] mt-2 pb-4 border-b border-[#181C19]/12">
                  {activeNode.layer}
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#36332E] leading-relaxed">
                  {activeNode.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-[#45423B]">
                  {activeNode.mechanisms.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9C7B52] mt-2 shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#181C19]/12">
                <div className="micro-kicker text-[10px] text-[#7A7265] mb-2">
                  APPLIED IN VERIFIED PROJECTS
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeNode.projectsUsing.map((proj) => (
                    <span
                      key={proj}
                      className="px-2.5 py-1 rounded-md bg-[#F6F3EC] border border-[#9C7B52]/30 micro-kicker text-[10px] text-[#181C19]"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Canvas + Accessible Keyboard Pills */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
              <div data-cursor-label="CLICK NODE" className="rounded-2xl transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(13,17,20,0.18)]">
                <SystemsTopologyMapCanvas
                  nodes={nodes}
                  activeId={activeId}
                  onSelect={setActiveId}
                  cap={cap}
                  reducedMotion={reducedMotion}
                />
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="System topology nodes">
                {nodes.map((node) => {
                  const active = node.id === activeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveId(node.id)}
                      className={`px-3.5 py-2 rounded-full micro-kicker text-[11px] border transition-all ${
                        active
                          ? 'bg-[#242E25] text-[#D7E26A] border-[#242E25]'
                          : 'bg-white/75 text-[#181C19] border-[#9C7B52]/35 hover:border-[#242E25]'
                      }`}
                    >
                      {node.code.split(' // ')[0]} · {node.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
