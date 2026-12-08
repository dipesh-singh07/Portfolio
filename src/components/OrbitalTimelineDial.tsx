import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

interface TimelineStop {
  id: string;
  tag: string;
  headline: string;
  title: string;
  detail: string;
  angleDeg: number;
}

const STOPS: TimelineStop[] = [
  {
    id: 'aktu',
    tag: '2029',
    headline: '7.4 / 10 CGPA',
    title: 'B.Tech CSE (Artificial Intelligence & Machine Learning)',
    detail: `${PORTFOLIO_DATA.profile.education.institution} (${PORTFOLIO_DATA.profile.education.graduation}). Core focus on DBMS ACID transactions, RAG pipelines, and distributed systems.`,
    angleDeg: -135,
  },
  {
    id: 'oss',
    tag: '26 PRs',
    headline: '12 Repos',
    title: 'Open-Source Upstream Pull Requests',
    detail: 'Merged upstream PRs across freeCodeCamp (#70935), Grafana dataviz (#398), diff2test (#29), Soup (#1903), ogcops (#457), loadwise (#740), and xSTUDENT.',
    angleDeg: -45,
  },
  {
    id: 'dsa',
    tag: '204+',
    headline: '394+ C++',
    title: 'LeetCode & Competitive C++ Implementations',
    detail: '147 Easy · 51 Medium · 6 Hard solved on LeetCode alongside 394+ C++17 data structures & contest files across GitHub.',
    angleDeg: 45,
  },
  {
    id: 'cbse',
    tag: 'CBSE',
    headline: '89.2% · 78.6%',
    title: 'Foundational Academic Track (Class X & XII)',
    detail: `Secondary foundation Class X (${PORTFOLIO_DATA.profile.education.classX}) and Senior Secondary Class XII (${PORTFOLIO_DATA.profile.education.classXII}).`,
    angleDeg: 135,
  },
];

export default function OrbitalTimelineDial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { onPointerMove } = useSpotlight();
  const active = STOPS[activeIdx];

  // Convert active angle to point on r=54 SVG circle centered at (70, 70)
  const rad = (active.angleDeg * Math.PI) / 180;
  const cx = 70;
  const cy = 70;
  const r = 52;
  const dotX = cx + r * Math.cos(rad);
  const dotY = cy + r * Math.sin(rad);

  return (
    <div
      onPointerMove={onPointerMove}
      className="cursor-spotlight rounded-2xl bg-[#1A221B] border border-[#F6F3EC]/15 hover:border-[#C8A27A]/45 p-5 sm:p-6 transition-colors duration-300"
    >
      <div className="micro-kicker text-[10px] text-[#D7E26A] mb-4">
        ORBITAL MILESTONE DIAL · EDUCATION &amp; PROOF
      </div>

      <div className="grid grid-cols-12 gap-4 items-center">
        {/* Rotary Architectural SVG Dial */}
        <div className="col-span-5 flex items-center justify-center">
          <div className="relative w-[136px] h-[136px]">
            <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="rgba(246, 243, 236, 0.16)"
                strokeWidth="1.2"
                strokeDasharray="3 5"
              />
              <circle
                cx={cx}
                cy={cy}
                r={r - 12}
                fill="none"
                stroke="rgba(200, 162, 122, 0.25)"
                strokeWidth="1"
              />
              {/* Radial pointer line */}
              <line
                x1={cx}
                y1={cy}
                x2={dotX}
                y2={dotY}
                stroke="#C8A27A"
                strokeWidth="1.2"
                strokeOpacity="0.6"
                style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
              {/* Stop nodes */}
              {STOPS.map((stop, idx) => {
                const a = (stop.angleDeg * Math.PI) / 180;
                const nx = cx + r * Math.cos(a);
                const ny = cy + r * Math.sin(a);
                const isSel = idx === activeIdx;
                return (
                  <g
                    key={stop.id}
                    role="button"
                    tabIndex={0}
                    aria-label={stop.title}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIdx(idx);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isSel ? 7 : 4.5}
                      fill={isSel ? '#D7E26A' : '#242E25'}
                      stroke={isSel ? '#0D1114' : '#C8A27A'}
                      strokeWidth="1.5"
                      style={{ transition: 'all 0.35s ease' }}
                    />
                  </g>
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-2">
              <span className="font-serif italic text-xl text-[#D7E26A] leading-none">
                {active.tag}
              </span>
              <span className="micro-kicker text-[8px] text-[#C8A27A] mt-1">
                {active.headline}
              </span>
            </div>
          </div>
        </div>

        {/* Synchronized Detail Readout & Quick Ticks */}
        <div className="col-span-7 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {STOPS.map((stop, idx) => (
              <button
                key={stop.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-2 py-0.5 rounded-full micro-kicker text-[9px] border transition-colors ${
                  idx === activeIdx
                    ? 'bg-[#D7E26A] text-[#0D1114] border-[#D7E26A]'
                    : 'border-[#F6F3EC]/20 text-[#C9C4B6] hover:border-[#C8A27A]'
                }`}
              >
                {stop.tag}
              </button>
            ))}
          </div>
          <div className="font-serif text-xl text-[#F6F3EC] leading-snug">
            {active.title}
          </div>
          <p className="text-xs text-[#C9C4B6] leading-relaxed">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
