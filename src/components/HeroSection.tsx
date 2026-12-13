import { ChangeEvent, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Camera, Mail, SlidersHorizontal, User } from 'lucide-react';
import { HeroContent } from '../types/portfolio';
import { HeroVisualShowcase } from './HeroVisualShowcase';

interface HeroSectionProps {
  hero: HeroContent;
  onUpdatePhoto: (photoDataUrl: string) => void;
  onOpenEditor: () => void;
}

export function HeroSection({ hero, onUpdatePhoto, onOpenEditor }: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdatePhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative z-10 border-b border-white/[0.06] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Column: Identity, Profile Portrait Frame, Typographic Hierarchy, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Status Label + Circular Profile Photograph Frame */}
            <div className="flex flex-wrap items-center gap-5">
              <div className="relative group shrink-0">
                <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full p-[2px] bg-gradient-to-br from-[#1677FF] via-cyan-400 to-[#0B1120] shadow-[0_0_28px_rgba(22,119,255,0.28)]">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0B1120] flex items-center justify-center">
                    {hero.profilePhotoUrl ? (
                      <img
                        src={hero.profilePhotoUrl}
                        alt="Ajay Maliram Varhade profile portrait"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-2">
                        <User className="h-6 w-6 text-cyan-300/90" aria-hidden="true" />
                        <span className="mt-1 text-[10px] font-medium tracking-wide text-slate-300">
                          AV Photo
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick local photo upload control so Ajay can insert his actual photograph */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload your profile photograph"
                  aria-label="Upload your profile photograph"
                  className="absolute -bottom-1 -right-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B1120] text-cyan-300 hover:bg-[#1677FF] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
              </div>

              <div className="space-y-1.5 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-cyan-300 tracking-wide">
                  {hero.statusLabel}
                </p>
                <p className="text-xs text-slate-400">
                  {hero.profilePhotoUrl
                    ? 'Profile portrait loaded'
                    : 'Click camera icon to preview your portrait'}
                </p>
              </div>
            </div>

            {/* Main Heading & Professional Title */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
                {hero.heading}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-medium text-[#60A5FA] tracking-tight">
                {hero.professionalTitle}
              </p>
            </div>

            {/* Tagline */}
            <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {hero.tagline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1677FF] px-6 py-3 min-h-[44px] text-sm font-semibold text-white hover:bg-[#2b84ff] transition-colors whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(22,119,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1120] px-6 py-3 min-h-[44px] text-sm font-semibold text-slate-100 hover:border-[#1677FF]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Contact Me</span>
              </button>

              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 min-h-[44px] text-sm font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Customize Content</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Engineering Focus Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <HeroVisualShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
