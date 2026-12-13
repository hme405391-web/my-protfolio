/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { PortfolioData } from './types/portfolio';
import { ParticleBackdrop } from './components/ParticleBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { InterestsSection } from './components/InterestsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BeyondClassroomSection } from './components/BeyondClassroomSection';
import { LearningRoadmapSection } from './components/LearningRoadmapSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PortfolioEditorDrawer } from './components/PortfolioEditorDrawer';

const STORAGE_KEY = 'ajay_varhade_portfolio_v2';

function loadSavedPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      hero: { ...DEFAULT_PORTFOLIO.hero, ...(parsed.hero ?? {}) },
      about: { ...DEFAULT_PORTFOLIO.about, ...(parsed.about ?? {}) },
      education: { ...DEFAULT_PORTFOLIO.education, ...(parsed.education ?? {}) },
      contact: { ...DEFAULT_PORTFOLIO.contact, ...(parsed.contact ?? {}) },
      interests: parsed.interests ?? DEFAULT_PORTFOLIO.interests,
      projects: parsed.projects ?? DEFAULT_PORTFOLIO.projects,
      achievements: parsed.achievements ?? DEFAULT_PORTFOLIO.achievements,
      roadmap: parsed.roadmap ?? DEFAULT_PORTFOLIO.roadmap,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(loadSavedPortfolio);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [portfolio]);

  const handleUpdatePhoto = (photoDataUrl: string) => {
    setPortfolio((prev) => ({
      ...prev,
      hero: { ...prev.hero, profilePhotoUrl: photoDataUrl },
    }));
  };

  const handleUpdateProjectLinks = (
    projectId: string,
    liveDemoUrl: string,
    githubUrl: string,
  ) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, liveDemoUrl, githubUrl } : p,
      ),
    }));
  };

  const handleReset = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05070D] bg-neural-grid text-slate-100 overflow-x-clip">
      <ParticleBackdrop />

      <Navbar />

      <main>
        <HeroSection
          hero={portfolio.hero}
          onUpdatePhoto={handleUpdatePhoto}
          onOpenEditor={() => setEditorOpen(true)}
        />

        <AboutEducationSection
          about={portfolio.about}
          education={portfolio.education}
        />

        <InterestsSection interests={portfolio.interests} />

        <ProjectsSection
          projects={portfolio.projects}
          onUpdateProjectLinks={handleUpdateProjectLinks}
        />

        <BeyondClassroomSection achievements={portfolio.achievements} />

        <LearningRoadmapSection roadmap={portfolio.roadmap} />

        <ContactSection
          contact={portfolio.contact}
          onOpenEditor={() => setEditorOpen(true)}
        />
      </main>

      <Footer onOpenEditor={() => setEditorOpen(true)} />

      <PortfolioEditorDrawer
        open={editorOpen}
        data={portfolio}
        onClose={() => setEditorOpen(false)}
        onChange={setPortfolio}
        onReset={handleReset}
      />
    </div>
  );
}
