import { useState } from 'react';
import { ArrowUpRight, FileDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';
import OrbitalTimelineDial from './OrbitalTimelineDial';

export default function LedgerSection() {
  const [selectedOrg, setSelectedOrg] = useState(PORTFOLIO_DATA.openSourceHighlights[0]);
  const { onPointerMove } = useSpotlight();

  return (
    <section
      id="ledger"
      className="relative bg-[#242E25] text-[#F6F3EC] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Authentic Featured Engineering Plate + Orbital Dial + OSS PR Inspector */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div>
              <div className="micro-kicker text-[#D7E26A] mb-2">
                CH. 07 // VERIFIED PROOF LEDGER
              </div>
              <h2 className="display-serif-lg text-[#F6F3EC]">
                Open Source, Algorithms &amp; <span className="italic text-[#C8A27A]">Credentials.</span>
              </h2>
            </div>

            <OrbitalTimelineDial />

            <div
              data-cursor-label="LIBRARYFLOW"
              onPointerMove={onPointerMove}
              className="group cursor-spotlight rounded-2xl overflow-hidden border border-[#F6F3EC]/15 hover:border-[#C8A27A]/60 bg-[#121713] shadow-xl transition-colors duration-300"
            >
              <img
                src="/images/edited/libraryflow-enhanced-plate.webp"
                alt="LibraryFlow Librarian and Student workspaces"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Interactive Upstream PR Spotlight */}
            <div
              onPointerMove={onPointerMove}
              className="cursor-spotlight rounded-2xl bg-[#1A221B] border border-[#F6F3EC]/15 hover:border-[#C8A27A]/45 p-5 sm:p-6 transition-colors duration-300"
            >
              <div className="micro-kicker text-[10px] text-[#D7E26A] mb-3">
                UPSTREAM PR SPOTLIGHT (26 MERGED ACROSS 12 REPOS)
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {PORTFOLIO_DATA.openSourceHighlights.map((pr) => {
                  const active = pr.org === selectedOrg.org;
                  return (
                    <button
                      key={pr.org}
                      type="button"
                      onClick={() => setSelectedOrg(pr)}
                      className={`px-2.5 py-1 rounded-full micro-kicker text-[10px] border transition-colors ${
                        active
                          ? 'bg-[#D7E26A] text-[#0D1114] border-[#D7E26A]'
                          : 'border-[#F6F3EC]/20 text-[#D7D2C5] hover:border-[#D7E26A]'
                      }`}
                    >
                      {pr.org}
                    </button>
                  );
                })}
              </div>

              <div className="micro-kicker text-[10px] text-[#C8A27A]">
                {selectedOrg.pr} · {selectedOrg.area}
              </div>
              <p className="mt-1.5 text-sm text-[#F4F1E8] leading-relaxed">
                {selectedOrg.summary}
              </p>
              <a
                href={selectedOrg.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 micro-kicker text-[10px] text-[#D7E26A] hover:underline"
              >
                VIEW PULL REQUEST <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Belgrade Arbor Style Hairline Ledger with Italic Lime Metrics */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-between">
            <div className="group/ledger border-t border-[#F6F3EC]/20">
              {PORTFOLIO_DATA.ledgerRows.map((row) => (
                <a
                  key={row.metric}
                  href={row.href}
                  data-cursor-label="OPEN PROOF"
                  target={row.href.startsWith('http') ? '_blank' : undefined}
                  rel={row.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group/row grid grid-cols-12 gap-4 items-baseline py-6 border-b border-[#F6F3EC]/20 hover:border-[#D7E26A]/65 transition-all duration-300 group-hover/ledger:opacity-35 hover:!opacity-100 hover:pl-3"
                >
                  <div className="col-span-4 sm:col-span-3 font-serif italic text-4xl sm:text-5xl text-[#D7E26A] tabular-nums">
                    {row.metric}
                  </div>
                  <div className="col-span-8 sm:col-span-8">
                    <div className="text-base sm:text-lg font-medium text-[#F6F3EC]">
                      {row.title}
                    </div>
                    <div className="text-xs sm:text-sm text-[#C9C4B6] mt-1 leading-relaxed">
                      {row.detail}
                    </div>
                  </div>
                  <div className="hidden sm:block sm:col-span-1 text-right micro-kicker text-[10px] text-[#C8A27A] tabular-nums">
                    {row.year}
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                data-magnetic
                href={PORTFOLIO_DATA.profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#D8CEB8] text-[#181C19] micro-kicker text-[11px] hover:bg-[#D7E26A] transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>DOWNLOAD RESUME PDF</span>
              </a>
              <a
                data-magnetic
                href={PORTFOLIO_DATA.profile.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#F6F3EC]/30 micro-kicker text-[11px] hover:border-[#D7E26A] hover:text-[#D7E26A] transition-colors"
              >
                <span>LEETCODE PROFILE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
