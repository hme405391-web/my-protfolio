import { motion } from 'motion/react';
import { Compass, Rocket, Trophy, Users, Zap } from 'lucide-react';
import { AchievementItem } from '../types/portfolio';

interface BeyondClassroomSectionProps {
  achievements: AchievementItem[];
}

const TIMELINE_ICONS = [Zap, Rocket, Compass, Users, Trophy];

export function BeyondClassroomSection({ achievements }: BeyondClassroomSectionProps) {
  return (
    <section className="relative z-10 border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-cyan-300">
            Hackathons &amp; Innovation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Beyond the Classroom
          </h2>
          <p className="text-sm sm:text-base text-slate-400 pt-1">
            Verified participation across collaborative hackathons, innovation challenges, and engineering problem-solving.
          </p>
        </div>

        {/* Modern Vertical Timeline Layout */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-[#1677FF] via-cyan-400/50 to-transparent"
          />

          <div className="space-y-6">
            {achievements.map((item, idx) => {
              const Icon = TIMELINE_ICONS[idx % TIMELINE_ICONS.length];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Timeline Node Icon */}
                  <div className="absolute left-0 top-5 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#1677FF]/45 bg-[#0B1120] text-cyan-300 shadow-[0_0_20px_rgba(22,119,255,0.2)]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>

                  {/* Timeline Card */}
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0B1120] p-5 sm:p-7 hover:border-[#1677FF]/45 transition-colors">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                      <span className="font-medium text-cyan-300">{item.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
