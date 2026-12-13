import { motion } from 'motion/react';
import { GraduationCap, MapPin, Layers } from 'lucide-react';
import { AboutContent, EducationContent } from '../types/portfolio';

interface AboutEducationSectionProps {
  about: AboutContent;
  education: EducationContent;
}

export function AboutEducationSection({ about, education }: AboutEducationSectionProps) {
  return (
    <section id="about" className="relative z-10 border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About Me Prose */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wide text-cyan-300">
                Profile &amp; Purpose
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                {about.heading}
              </h2>
            </div>

            <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-[68ch]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Education & Academic Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-[#0B1120] p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium tracking-wide text-cyan-300">
                    Education
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white leading-snug">
                    Academic Profile
                  </h3>
                </div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1677FF]/35 bg-[#1677FF]/10 text-[#60A5FA] shrink-0">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <dl className="space-y-5">
                <div>
                  <dt className="text-xs text-slate-400">Institution</dt>
                  <dd className="mt-1 text-base font-semibold text-white leading-snug">
                    {education.institution}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-400">Degree &amp; Specialization</dt>
                  <dd className="mt-1 text-sm sm:text-base font-medium text-cyan-300">
                    {education.degree}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1 border-t border-white/[0.06]">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-[#1677FF]" aria-hidden="true" />
                      <span>Academic Year</span>
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-200">{education.year}</dd>
                  </div>

                  <div>
                    <dt className="text-xs text-slate-400">Division</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-200">{education.division}</dd>
                  </div>
                </div>

                <div className="pt-1 border-t border-white/[0.06]">
                  <dt className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-200">{education.location}</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
