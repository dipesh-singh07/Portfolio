import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  onNavigate: (id: string) => void;
  reducedMotion: boolean;
}

export default function FooterSection({ onNavigate, reducedMotion }: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const colsRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }) + ' IST'
        );
      } catch {
        setIstTime('IST');
      }
    };
    updateTime();
    const id = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!footerRef.current || !colsRef.current || reducedMotion) return;
    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      const children = Array.from(colsRef.current!.children);
      gsap.fromTo(
        children,
        isMobile
          ? { opacity: 0.2, y: 20 }
          : { filter: 'blur(8px)', opacity: 0.15, y: 24 },
        {
          filter: 'blur(0px)',
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO_DATA.profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\nReply to: ${email.trim()}`);
    window.open(`mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative bg-[#E4ECEF] text-[#161A18] pt-24 pb-8 overflow-hidden"
    >
      <div className="section-container relative z-10">
        <div ref={colsRef} className="grid grid-cols-12 gap-8 lg:gap-12 pb-20">
          {/* Column 1: Minimalist Underlined Inquiry Form */}
          <div className="col-span-12 lg:col-span-5 min-w-0">
            <div className="micro-kicker text-[#7A6345] mb-2">CH. 08 // DIRECT INQUIRY</div>
            <h2 className="display-serif-lg text-[#161A18]">
              Let&apos;s build <span className="italic text-[#7A6345]">deterministic</span> software.
            </h2>
            <p className="mt-3 text-sm text-[#4A5357] leading-relaxed">
              Open for Software Engineering Internships, Full-Stack &amp; Backend builds, and Applied Generative AI roles.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="micro-kicker text-[10px] text-[#5C666B] block mb-1">
                    YOUR NAME *
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full bg-transparent border-b border-[#161A18]/30 py-2 text-sm text-[#161A18] placeholder-[#828E93] focus:outline-none focus:border-[#161A18]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="micro-kicker text-[10px] text-[#5C666B] block mb-1">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full bg-transparent border-b border-[#161A18]/30 py-2 text-sm text-[#161A18] placeholder-[#828E93] focus:outline-none focus:border-[#161A18]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="micro-kicker text-[10px] text-[#5C666B] block mb-1">
                  MESSAGE / OPPORTUNITY *
                </label>
                <input
                  id="contact-message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, engineering team, or project scope..."
                  className="w-full bg-transparent border-b border-[#161A18]/30 py-2 text-sm text-[#161A18] placeholder-[#828E93] focus:outline-none focus:border-[#161A18]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  data-magnetic
                  className="arch-link micro-kicker text-[11px] text-[#161A18] font-medium"
                >
                  {submitted ? 'MAIL COMPOSER OPENED ->' : "LET'S BEGIN ->"}
                </button>
                <button
                  type="button"
                  data-magnetic
                  data-cursor-label={copied ? 'COPIED' : 'COPY EMAIL'}
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#161A18]/25 hover:border-[#161A18] micro-kicker text-[10px] max-w-full break-all text-left transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#242E25] shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                  <span>{copied ? 'EMAIL COPIED' : PORTFOLIO_DATA.profile.email}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Chapter Navigation & Profiles */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-w-0 space-y-6">
            <div>
              <div className="micro-kicker text-[10px] text-[#7A6345] mb-3">CHAPTERS</div>
              <nav className="flex flex-col gap-1.5 items-start">
                {PORTFOLIO_DATA.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onNavigate(ch.id)}
                    className="arch-link text-sm text-[#2E3538] hover:text-[#161A18]"
                  >
                    {ch.label}
                  </button>
                ))}
              </nav>
            </div>

            <div>
              <div className="micro-kicker text-[10px] text-[#7A6345] mb-3">PROFILES</div>
              <div className="flex flex-col gap-1.5 items-start text-sm">
                <a href={PORTFOLIO_DATA.profile.links.github} target="_blank" rel="noreferrer" className="arch-link inline-flex items-center gap-1">
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a href={PORTFOLIO_DATA.profile.links.linkedin} target="_blank" rel="noreferrer" className="arch-link inline-flex items-center gap-1">
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a href={PORTFOLIO_DATA.profile.links.leetcode} target="_blank" rel="noreferrer" className="arch-link inline-flex items-center gap-1">
                  LeetCode (204+) <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Direct Contact Details & Location */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 min-w-0 space-y-4">
            <div className="micro-kicker text-[10px] text-[#7A6345]">DIRECT CHANNELS</div>
            <div className="space-y-1.5 text-sm text-[#2E3538]">
              <div className="break-all">
                <a href={`mailto:${PORTFOLIO_DATA.profile.email}`} className="arch-link font-medium text-[#161A18]">
                  {PORTFOLIO_DATA.profile.email}
                </a>
              </div>
              <div>{PORTFOLIO_DATA.profile.phone}</div>
              <div className="text-[#5C666B]">{PORTFOLIO_DATA.profile.location}</div>
              <div className="font-mono text-xs text-[#7A6345] tabular-nums pt-1">{istTime}</div>
            </div>
            <p className="text-xs text-[#5C666B] leading-relaxed pt-4 max-w-sm">
              Every project, benchmark, and open-source PR documented on this site is sourced from verified repositories and local test runs.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Silhouette + Giant Translucent Watermark */}
      <div className="relative pt-16 sm:pt-24 mt-4 border-t border-[#161A18]/10 bg-gradient-to-b from-[#E4ECEF] via-[#B4C4CC] to-[#1A2227] text-[#F6F3EC]">
        <div className="section-container flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-4">
          <div className="micro-kicker text-[10px] text-[#F6F3EC]/85">
            &copy; 2026 DIPESH SINGH · ALL AUTHENTIC WORK VERIFIED
          </div>
          <div className="display-serif-hero uppercase text-[#F6F3EC]/25 leading-none select-none text-right">
            DIPESH SINGH
          </div>
        </div>
      </div>
    </footer>
  );
}
