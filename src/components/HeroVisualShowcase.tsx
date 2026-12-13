import { useState } from 'react';
import { ArrowUpRight, Brain, Globe, ShieldCheck } from 'lucide-react';

interface FocusSlide {
  id: 'ai' | 'cyber' | 'web';
  tabLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  imageUrl: string;
  targetSection: string;
  icon: typeof Brain;
}

const FOCUS_SLIDES: FocusSlide[] = [
  {
    id: 'ai',
    tabLabel: 'AI & Data Science',
    eyebrow: 'Core Specialization · B.Tech',
    title: 'Intelligent Systems & Environmental Data',
    summary:
      'Exploring machine intelligence, pattern analysis, and clarity-first data visualization through AirAware and foundational coursework.',
    imageUrl: '/src/assets/images/project_airaware_1797141657035.jpg',
    targetSection: 'projects',
    icon: Brain,
  },
  {
    id: 'cyber',
    tabLabel: 'Cybersecurity',
    eyebrow: 'Defensive Security Focus',
    title: 'URL & Threat Risk Intelligence',
    summary:
      'Studying phishing detection, network safety principles, and practical security tooling with CyberShield.',
    imageUrl: '/src/assets/images/project_cybershield_1797141657349.jpg',
    targetSection: 'projects',
    icon: ShieldCheck,
  },
  {
    id: 'web',
    tabLabel: 'Web Engineering',
    eyebrow: 'Interactive Interfaces',
    title: 'Modern Responsive Web Architecture',
    summary:
      'Building fast, accessible TypeScript and React applications designed for clarity, precision, and real-world usability.',
    imageUrl: '/src/assets/images/project_portfolio_1797141656894.jpg',
    targetSection: 'skills',
    icon: Globe,
  },
];

export function HeroVisualShowcase() {
  const [activeId, setActiveId] = useState<FocusSlide['id']>('web');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeSlide = FOCUS_SLIDES.find((s) => s.id === activeId) ?? FOCUS_SLIDES[0];
  const Icon = activeSlide.icon;
  const imageFailed = failedImages[activeSlide.id];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 4, y: nx * 4 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scrollToTarget = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full space-y-3.5">
      {/* Interactive Domain Switcher */}
      <div
        role="tablist"
        aria-label="Engineering focus showcase"
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B1120] p-1.5"
      >
        {FOCUS_SLIDES.map((slide) => {
          const isSelected = slide.id === activeId;
          return (
            <button
              key={slide.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveId(slide.id)}
              className={`flex-1 rounded-lg px-3 py-2 min-h-[38px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                isSelected
                  ? 'bg-[#1677FF] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {slide.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Interactive Obsidian Showcase Frame */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B1120] transition-transform duration-200 ease-out shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070B14]">
          {!imageFailed ? (
            <img
              key={activeSlide.id}
              src={activeSlide.imageUrl}
              alt={`${activeSlide.tabLabel} visual showcase`}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
              }
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#09162D] to-[#05070D] p-8 text-center">
              <Icon className="h-10 w-10 text-cyan-300 mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-white">
                {activeSlide.title}
              </p>
            </div>
          )}

          {/* Measured Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/45 to-transparent"
          />

          {/* Overlay Content */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs text-cyan-300 font-medium">
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-md">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeSlide.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeSlide.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToTarget(activeSlide.targetSection)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#05070D]/90 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-white hover:border-[#1677FF] hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 self-start sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                <span>View Section</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
