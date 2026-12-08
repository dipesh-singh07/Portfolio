import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function InteractiveGraphBfs() {
  const rows = 4;
  const cols = 9;
  const start = '0,0';
  const target = '3,8';
  const [walls, setWalls] = useState<Set<string>>(
    () => new Set(['1,2', '2,2', '0,5', '1,5', '2,6'])
  );
  const [visited, setVisited] = useState<Set<string>>(() => new Set());
  const [path, setPath] = useState<Set<string>>(() => new Set());
  const [running, setRunning] = useState(false);

  const toggleWall = (key: string) => {
    if (running || key === start || key === target) return;
    setVisited(new Set());
    setPath(new Set());
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const runBfs = async () => {
    if (running) return;
    setRunning(true);
    setVisited(new Set());
    setPath(new Set());

    const queue: [number, number][] = [[0, 0]];
    const seen = new Set<string>([start]);
    const parent: Record<string, string> = {};
    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    let found = false;

    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      const key = `${r},${c}`;
      setVisited(new Set(seen));
      if (key === target) {
        found = true;
        break;
      }
      await new Promise((res) => setTimeout(res, 22));
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nKey = `${nr},${nc}`;
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          !seen.has(nKey) &&
          !walls.has(nKey)
        ) {
          seen.add(nKey);
          parent[nKey] = key;
          queue.push([nr, nc]);
        }
      }
    }

    if (found) {
      const shortest = new Set<string>();
      let cur: string | undefined = target;
      while (cur) {
        shortest.add(cur);
        cur = parent[cur];
      }
      setPath(shortest);
    }
    setRunning(false);
  };

  return (
    <div className="rounded-2xl bg-[#131F29] border border-[#F6F3EC]/15 p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F6F3EC]/12 mb-5">
          <div>
            <div className="micro-kicker text-[10px] text-[#D7E26A]">
              INTERACTIVE ALGORITHM LAB
            </div>
            <h4 className="font-serif text-2xl text-[#F6F3EC] mt-0.5">
              Shortest-Path Graph BFS
            </h4>
            <p className="text-xs text-[#A9BCC8] mt-0.5">
              Click grid cells to toggle obstacle walls, then trace BFS from S to T.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={running}
              onClick={() => {
                setVisited(new Set());
                setPath(new Set());
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#F6F3EC]/25 micro-kicker text-[10px] text-[#F6F3EC] hover:border-[#D7E26A]"
            >
              <RotateCcw className="w-3 h-3" /> CLEAR
            </button>
            <button
              type="button"
              disabled={running}
              onClick={runBfs}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D7E26A] text-[#0D1114] micro-kicker text-[10px] hover:bg-[#C8A27A] disabled:opacity-50 transition-colors"
            >
              <Play className="w-3 h-3" /> {running ? 'TRACING' : 'RUN BFS'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-9 gap-1.5">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const key = `${r},${c}`;
              const isStart = key === start;
              const isTarget = key === target;
              const isWall = walls.has(key);
              const isPath = path.has(key);
              const isVis = visited.has(key);

              return (
                <button
                  key={key}
                  type="button"
                  aria-label={`Grid cell ${r},${c}`}
                  onClick={() => toggleWall(key)}
                  className={`h-9 rounded-md font-mono text-[11px] border transition-colors ${
                    isStart || isTarget
                      ? 'bg-[#C8A27A] text-[#0D1114] border-[#C8A27A] font-bold'
                      : isWall
                      ? 'bg-[#090F14] border-[#314557]'
                      : isPath
                      ? 'bg-[#D7E26A] text-[#0D1114] border-[#D7E26A]'
                      : isVis
                      ? 'bg-[#2B4357] border-[#4A6A84]'
                      : 'bg-[#192835] border-[#2C4052] hover:border-[#C8A27A]'
                  }`}
                >
                  {isStart ? 'S' : isTarget ? 'T' : isPath ? '•' : ''}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#F6F3EC]/12 grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#192835]/70">
          <div className="micro-kicker text-[10px] text-[#C8A27A]">BASIC-TUTOR STAGE 1</div>
          <div className="text-[#F6F3EC] font-medium mt-1">
            Hit Rate@5: 100% · MRR@5: 0.8667
          </div>
          <div className="text-[11px] text-[#A9BCC8] mt-0.5">55 local ChromaDB chunks</div>
        </div>
        <div className="p-3 rounded-xl bg-[#192835]/70">
          <div className="micro-kicker text-[10px] text-[#C8A27A]">C++ GRAPH PRACTICE</div>
          <div className="text-[#F6F3EC] font-medium mt-1">
            BFS, DFS, Topo Sort, DSU
          </div>
          <div className="text-[11px] text-[#A9BCC8] mt-0.5">394+ C++ DSA files</div>
        </div>
      </div>
    </div>
  );
}

export default function GroundedAiSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cases = PORTFOLIO_DATA.ragCitations;
  const [selectedId, setSelectedId] = useState(cases[0].id);
  const activeCase = cases.find((c) => c.id === selectedId) || cases[0];

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { filter: 'blur(12px)', opacity: 0.2, y: 24 },
        {
          filter: 'blur(0px)',
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="grounded-ai"
      ref={sectionRef}
      className="relative bg-[#1E2E3B] text-[#F6F3EC] py-24 sm:py-32 overflow-hidden"
    >
      <div className="section-container relative z-10">
        {/* Atmospheric Chapter Title (Your Roots Equivalent) */}
        <div className="max-w-4xl mb-14">
          <div className="micro-kicker text-[#D7E26A] mb-3">
            CH. 05 // APPLIED GENERATIVE AI &amp; RETRIEVAL GROUNDING (02)
          </div>
          <h2 ref={titleRef} className="display-serif-xl text-[#F6F3EC]">
            Zero-Hallucination{' '}
            <span className="italic text-[#C8A27A]">Intelligence.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#C4D4DE] leading-relaxed max-w-2xl">
            Retrieval-Augmented Generation built for verifiability: deterministic T=0.0 prompting, 1-indexed PDF page &amp; section citations, strict &ldquo;Not found&rdquo; refusal boundaries, and automated retrieval evaluation.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left: Interactive HR Policy RAG Citation Inspector */}
          <div className="col-span-12 lg:col-span-7 rounded-2xl bg-[#131F29] border border-[#F6F3EC]/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="micro-kicker text-[10px] text-[#C8A27A]">
                  HR POLICY ASSISTANT · VERIFIED GROUNDING CASES
                </span>
                <div className="flex flex-wrap gap-2">
                  {cases.map((item) => {
                    const active = item.id === activeCase.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`px-3 py-1.5 rounded-full micro-kicker text-[10px] border transition-colors ${
                          active
                            ? 'bg-[#D7E26A] text-[#0D1114] border-[#D7E26A]'
                            : 'border-[#F6F3EC]/25 text-[#D0DEE6] hover:border-[#D7E26A]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#192835] border border-[#F6F3EC]/10 mb-4">
                <div className="micro-kicker text-[10px] text-[#A9BCC8] mb-1">QUERY</div>
                <div className="text-sm sm:text-base font-medium text-[#F6F3EC]">
                  {activeCase.question}
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border mb-5 ${
                  activeCase.refusal
                    ? 'bg-[#361D22]/60 border-[#E57373]/40'
                    : 'bg-[#1D352B]/65 border-[#D7E26A]/35'
                }`}
              >
                <div className="flex items-center gap-2 micro-kicker text-[10px] mb-1.5">
                  {activeCase.refusal ? (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5 text-[#FCA5A5]" />
                      <span className="text-[#FCA5A5]">ENFORCED REFUSAL</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D7E26A]" />
                      <span className="text-[#D7E26A]">VERIFIED CITATION</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-[#F6F3EC] leading-relaxed">{activeCase.answer}</p>
                <div className="mt-2.5 micro-kicker text-[10px] text-[#C8A27A]">
                  SOURCE: {activeCase.citation}
                </div>
              </div>
            </div>

            {/* Real Screenshot Proof of Selected RAG Case */}
            <figure className="rounded-xl overflow-hidden border border-[#F6F3EC]/15 bg-[#0B1218]">
              <img
                src={activeCase.screenshot}
                alt={activeCase.label}
                loading="lazy"
                className="w-full aspect-[16/9] object-cover object-top"
              />
            </figure>
          </div>

          {/* Right: Playable Graph BFS Lab & Retrieval Metrics */}
          <div className="col-span-12 lg:col-span-5">
            <InteractiveGraphBfs />
          </div>
        </div>
      </div>
    </section>
  );
}
