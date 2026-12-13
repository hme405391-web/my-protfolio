import { motion } from 'motion/react';
import { Brain, Code2, Database, Globe, ShieldCheck, Terminal } from 'lucide-react';
import { TechnicalInterest } from '../types/portfolio';

interface InterestsSectionProps {
  interests: TechnicalInterest[];
}

const ICON_MAP: Record<TechnicalInterest['iconKey'], typeof Brain> = {
  brain: Brain,
  database: Database,
  shield: ShieldCheck,
  globe: Globe,
  code: Code2,
  terminal: Terminal,
};

export function InterestsSection({ interests }: InterestsSectionProps) {
  return (
    <section id="skills" className="relative z-10 border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-cyan-300">
              Learning &amp; Exploration Areas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Technical Interests
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Core domains I am actively studying, experimenting with, and building foundational skills in during my B.Tech journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey] || Brain;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6 sm:p-7 transition-colors duration-200 hover:border-[#1677FF]/55"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1677FF]/30 bg-[#1677FF]/10 text-[#60A5FA] group-hover:text-cyan-300 group-hover:border-cyan-400/50 transition-colors">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs text-slate-400 font-medium">
                    {item.focusArea}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
