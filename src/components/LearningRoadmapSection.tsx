import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, Compass } from 'lucide-react';
import { RoadmapTopic } from '../types/portfolio';

interface LearningRoadmapSectionProps {
  roadmap: RoadmapTopic[];
}

export function LearningRoadmapSection({ roadmap }: LearningRoadmapSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(roadmap[0]?.id ?? '');
  const activeTopic = roadmap.find((t) => t.id === selectedId) ?? roadmap[0];

  return (
    <section id="journey" className="relative z-10 border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-cyan-300">
              Continuous Growth Roadmap
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              My Learning Journey
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Select any track below to explore my ongoing learning interests and current engineering study goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Roadmap Selector Rail */}
          <div
            role="tablist"
            aria-label="Learning roadmap tracks"
            className="lg:col-span-5 space-y-2.5"
          >
            {roadmap.map((topic, index) => {
              const isSelected = activeTopic?.id === topic.id;
              return (
                <button
                  key={topic.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(topic.id)}
                  className={`w-full flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 min-h-[56px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                    isSelected
                      ? 'border-[#1677FF] bg-[#1677FF]/12 text-white'
                      : 'border-white/[0.08] bg-[#0B1120] text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 font-mono-tech">
                      0{index + 1} · {topic.stage}
                    </p>
                    <p className="font-display text-base font-semibold truncate mt-0.5">
                      {topic.title}
                    </p>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'text-cyan-300 translate-x-0.5' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Selected Roadmap Track Detail Panel */}
          {activeTopic && (
            <motion.div
              key={activeTopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              role="tabpanel"
              className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#0B1120] p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-cyan-300">{activeTopic.stage}</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeTopic.title}
                  </h3>
                </div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shrink-0">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <p className="text-base text-slate-300 leading-relaxed">{activeTopic.summary}</p>

              <div className="space-y-3 pt-1">
                <p className="text-xs font-medium text-slate-400">
                  Current Focus &amp; Exploration Goals
                </p>
                <ul className="space-y-3">
                  {activeTopic.focusPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2
                        className="h-4 w-4 text-[#1677FF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
