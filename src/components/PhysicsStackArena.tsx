import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface StackOrbItem {
  id: string;
  label: string;
  group: string;
  tone: 'cream' | 'obsidian' | 'lime' | 'bronze';
  radius: number;
}

interface OrbBody extends StackOrbItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface PhysicsStackArenaProps {
  reducedMotion: boolean;
}

const STACK_ORBS: StackOrbItem[] = [
  { id: 'node', label: 'Node.js', group: 'Web & Backend', tone: 'cream', radius: 40 },
  { id: 'mongo', label: 'MongoDB ACID', group: 'Data & Security', tone: 'lime', radius: 46 },
  { id: 'express', label: 'Express 5', group: 'Web & Backend', tone: 'obsidian', radius: 40 },
  { id: 'react', label: 'React 18', group: 'Web & Backend', tone: 'cream', radius: 40 },
  { id: 'ts', label: 'TypeScript', group: 'Languages', tone: 'bronze', radius: 42 },
  { id: 'cpp', label: 'C++17 · 394+', group: 'Languages', tone: 'obsidian', radius: 44 },
  { id: 'python', label: 'Python 3.12', group: 'Languages', tone: 'cream', radius: 42 },
  { id: 'fastapi', label: 'FastAPI', group: 'Web & Backend', tone: 'obsidian', radius: 37 },
  { id: 'chroma', label: 'ChromaDB', group: 'Generative AI & RAG', tone: 'lime', radius: 42 },
  { id: 'langchain', label: 'LangChain', group: 'Generative AI & RAG', tone: 'bronze', radius: 41 },
  { id: 'gemini', label: 'Gemini T=0.0', group: 'Generative AI & RAG', tone: 'obsidian', radius: 44 },
  { id: 'three', label: 'Three.js / R3F', group: 'Web & Backend', tone: 'cream', radius: 45 },
  { id: 'gsap', label: 'GSAP + Lenis', group: 'Motion Engine', tone: 'obsidian', radius: 44 },
  { id: 'jwt', label: 'JWT + RBAC', group: 'Data & Security', tone: 'bronze', radius: 42 },
  { id: 'vitest', label: 'Vitest · Supertest', group: 'Data & Security', tone: 'cream', radius: 46 },
];

const TONE_CLASSES: Record<StackOrbItem['tone'], string> = {
  cream: 'bg-[#F6F3EC] text-[#181C19] border-[#C8A27A]/50 shadow-[0_10px_24px_rgba(0,0,0,0.3)]',
  obsidian: 'bg-[#171F26] text-[#F6F3EC] border-[#C8A27A]/45 shadow-[0_10px_24px_rgba(0,0,0,0.45)]',
  lime: 'bg-[#D7E26A] text-[#0D1114] border-[#0D1114]/20 shadow-[0_10px_24px_rgba(215,226,106,0.18)]',
  bronze: 'bg-[#C8A27A] text-[#0D1114] border-[#F6F3EC]/30 shadow-[0_10px_24px_rgba(200,162,122,0.22)]',
};

export default function PhysicsStackArena({ reducedMotion }: PhysicsStackArenaProps) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const orbElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const bodiesRef = useRef<OrbBody[]>([]);
  const dragRef = useRef<{ index: number; offsetX: number; offsetY: number; lastX: number; lastY: number } | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const visibleRef = useRef(true);
  const [selectedOrb, setSelectedOrb] = useState<StackOrbItem>(STACK_ORBS[1]);
  const [compact, setCompact] = useState(false);

  const displayOrbs = useMemo(
    () => (compact ? STACK_ORBS.slice(0, 10) : STACK_ORBS),
    [compact]
  );

  useEffect(() => {
    const checkViewport = () => setCompact(window.innerWidth < 640);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const scatterBodies = (w: number, h: number) => {
    bodiesRef.current = displayOrbs.map((item, i) => {
      const r = compact ? Math.round(item.radius * 0.78) : item.radius;
      const cols = Math.max(3, Math.floor(w / (r * 2.4)));
      const col = i % cols;
      const row = Math.floor(i / cols);
      const spacingX = w / cols;
      return {
        ...item,
        radius: r,
        x: Math.max(r + 8, Math.min(w - r - 8, spacingX * (col + 0.5) + ((i % 3) - 1) * 14)),
        y: Math.max(r + 10, Math.min(h - r - 10, 38 + row * (r * 1.45))),
        vx: ((i % 5) - 2) * 1.15,
        vy: -1.5 - (i % 4) * 0.8,
      };
    });
  };

  useEffect(() => {
    if (reducedMotion || !arenaRef.current) return;
    const arena = arenaRef.current;

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(arena);

    const init = () => {
      const rect = arena.getBoundingClientRect();
      scatterBodies(Math.max(rect.width, 300), Math.max(rect.height, 260));
    };
    init();

    let rafId = 0;

    const step = () => {
      rafId = window.requestAnimationFrame(step);
      if (!visibleRef.current) return;

      const rect = arena.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const bodies = bodiesRef.current;
      const gravity = 0.24;
      const damping = 0.992;
      const restitution = 0.62;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (dragRef.current && dragRef.current.index === i) {
          continue;
        }

        b.vy += gravity;
        b.vx *= damping;
        b.vy *= damping;

        // Subtle cursor hover repulsion wave
        if (pointerRef.current.active) {
          const dx = b.x - pointerRef.current.x;
          const dy = b.y - pointerRef.current.y;
          const distSq = dx * dx + dy * dy;
          const influence = b.radius + 78;
          if (distSq > 4 && distSq < influence * influence) {
            const dist = Math.sqrt(distSq);
            const push = ((influence - dist) / influence) * 0.52;
            b.vx += (dx / dist) * push;
            b.vy += (dy / dist) * push - 0.12;
          }
        }

        b.x += b.vx;
        b.y += b.vy;

        // Bounds
        if (b.x - b.radius < 8) {
          b.x = b.radius + 8;
          b.vx = Math.abs(b.vx) * restitution;
        } else if (b.x + b.radius > w - 8) {
          b.x = w - b.radius - 8;
          b.vx = -Math.abs(b.vx) * restitution;
        }

        if (b.y - b.radius < 8) {
          b.y = b.radius + 8;
          b.vy = Math.abs(b.vy) * restitution;
        } else if (b.y + b.radius > h - 8) {
          b.y = h - b.radius - 8;
          b.vy = -Math.abs(b.vy) * 0.48;
          b.vx *= 0.96;
        }
      }

      // Circle-circle rigid collision pass (2 iterations for calm resting stack)
      for (let iter = 0; iter < 2; iter++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minDist = a.radius + b.radius + 4;
            const distSq = dx * dx + dy * dy;
            if (distSq < minDist * minDist) {
              const dist = Math.max(0.01, Math.sqrt(distSq));
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;

              const aDragged = dragRef.current?.index === i;
              const bDragged = dragRef.current?.index === j;

              if (!aDragged) {
                a.x -= nx * overlap * (bDragged ? 2 : 1);
                a.y -= ny * overlap * (bDragged ? 2 : 1);
              }
              if (!bDragged) {
                b.x += nx * overlap * (aDragged ? 2 : 1);
                b.y += ny * overlap * (aDragged ? 2 : 1);
              }

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -(1 + restitution) * velAlongNormal * 0.5;
                if (!aDragged) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (!bDragged) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const el = orbElsRef.current[b.id];
        if (el) {
          el.style.transform = `translate3d(${(b.x - b.radius).toFixed(1)}px, ${(b.y - b.radius).toFixed(1)}px, 0)`;
        }
      }
    };

    rafId = window.requestAnimationFrame(step);

    const onResize = () => init();
    window.addEventListener('resize', onResize);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [compact, displayOrbs, reducedMotion]);

  const handleScatter = () => {
    const bodies = bodiesRef.current;
    bodies.forEach((b, i) => {
      b.vx = ((i % 7) - 3) * 3.2;
      b.vy = -5.5 - (i % 4) * 1.4;
    });
  };

  if (reducedMotion) {
    return (
      <div className="rounded-2xl border border-[#F6F3EC]/15 bg-[#0D1114]/80 backdrop-blur-md p-6 mb-6">
        <div className="micro-kicker text-[10px] text-[#D7E26A] mb-3">
          THE STACK, IN YOUR HANDS · REDUCED MOTION GRID
        </div>
        <div className="flex flex-wrap gap-2.5">
          {STACK_ORBS.map((orb) => (
            <button
              key={orb.id}
              type="button"
              onClick={() => setSelectedOrb(orb)}
              className={`px-3.5 py-2 rounded-full border micro-kicker text-[10px] ${TONE_CLASSES[orb.tone]}`}
            >
              {orb.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#C8A27A]/30 bg-[#10161B]/88 backdrop-blur-md overflow-hidden mb-8 shadow-[0_24px_60px_rgba(0,0,0,0.42)]">
      {/* Arena Header Strip */}
      <div className="px-5 sm:px-6 py-3.5 border-b border-[#F6F3EC]/12 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 micro-kicker text-[10px] text-[#D7E26A]">
            <Sparkles className="w-3.5 h-3.5" /> THE STACK, IN YOUR HANDS
          </span>
          <span className="text-xs text-[#C6BFB2] hidden sm:inline">
            · Active: <strong className="text-[#F6F3EC]">{selectedOrb.label}</strong> ({selectedOrb.group})
          </span>
        </div>
        <button
          type="button"
          data-magnetic
          onClick={handleScatter}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C8A27A]/40 hover:border-[#D7E26A] hover:text-[#D7E26A] micro-kicker text-[10px] text-[#F6F3EC] transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> SCATTER ORBS
        </button>
      </div>

      {/* Rigid-Body Interactive Arena */}
      <div
        ref={arenaRef}
        data-cursor-label="DRAG OR TOSS"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          pointerRef.current = { x: px, y: py, active: true };

          if (dragRef.current) {
            const b = bodiesRef.current[dragRef.current.index];
            if (b) {
              const nx = Math.max(b.radius + 8, Math.min(rect.width - b.radius - 8, px + dragRef.current.offsetX));
              const ny = Math.max(b.radius + 8, Math.min(rect.height - b.radius - 8, py + dragRef.current.offsetY));
              b.vx = (nx - dragRef.current.lastX) * 0.85;
              b.vy = (ny - dragRef.current.lastY) * 0.85;
              b.x = nx;
              b.y = ny;
              dragRef.current.lastX = nx;
              dragRef.current.lastY = ny;
            }
          }
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
          dragRef.current = null;
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        className="relative h-[280px] sm:h-[320px] w-full overflow-hidden blueprint-grid select-none touch-pan-y"
      >
        {displayOrbs.map((orb, idx) => {
          const r = compact ? Math.round(orb.radius * 0.78) : orb.radius;
          return (
            <button
              key={orb.id}
              ref={(el) => {
                orbElsRef.current[orb.id] = el;
              }}
              type="button"
              onMouseEnter={() => setSelectedOrb(orb)}
              onPointerDown={(e) => {
                e.stopPropagation();
                setSelectedOrb(orb);
                const rect = arenaRef.current?.getBoundingClientRect();
                const body = bodiesRef.current[idx];
                if (!rect || !body) return;
                const px = e.clientX - rect.left;
                const py = e.clientY - rect.top;
                dragRef.current = {
                  index: idx,
                  offsetX: body.x - px,
                  offsetY: body.y - py,
                  lastX: body.x,
                  lastY: body.y,
                };
              }}
              style={{ width: `${r * 2}px`, height: `${r * 2}px` }}
              className={`absolute top-0 left-0 rounded-full border flex items-center justify-center text-center px-2 cursor-grab active:cursor-grabbing will-change-transform transition-shadow hover:ring-2 hover:ring-[#D7E26A]/70 ${TONE_CLASSES[orb.tone]}`}
            >
              <span className="font-mono text-[9.5px] sm:text-[10.5px] font-medium leading-tight tracking-tight pointer-events-none">
                {orb.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
