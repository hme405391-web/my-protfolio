import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, FolderGit2, Layers, Link2, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onUpdateProjectLinks: (projectId: string, liveDemoUrl: string, githubUrl: string) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Cybersecurity', 'AI & Data', 'Web Engineering'];

export function ProjectsSection({ projects, onUpdateProjectLinks }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [draftDemoUrl, setDraftDemoUrl] = useState('');
  const [draftGithubUrl, setDraftGithubUrl] = useState('');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const openLinkEditor = (project: ProjectItem) => {
    setEditingProject(project);
    setDraftDemoUrl(project.liveDemoUrl);
    setDraftGithubUrl(project.githubUrl);
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    onUpdateProjectLinks(editingProject.id, draftDemoUrl.trim(), draftGithubUrl.trim());
    setEditingProject(null);
  };

  return (
    <section id="projects" className="relative z-10 border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        {/* Section Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-cyan-300">
              Selected Engineering Builds
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B1120] p-1.5 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                    isSelected
                      ? 'bg-[#1677FF] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => {
            const hasImageError = failedImages[project.id] || !project.imageUrl;
            const hasLiveUrl = /^https?:\/\//i.test(project.liveDemoUrl);
            const hasGithubUrl = /^https?:\/\//i.test(project.githubUrl);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0B1120] overflow-hidden transition-colors duration-200 hover:border-[#1677FF]/55"
              >
                {/* 4:3 Project Visual with Mandatory Fallback */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070B14] border-b border-white/[0.06]">
                  {!hasImageError ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} project visual preview`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#09162D] to-[#05070D] p-6 text-center">
                      <Layers className="h-8 w-8 text-cyan-400/80 mb-2" aria-hidden="true" />
                      <p className="font-display text-base font-semibold text-white">
                        {project.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{project.category}</p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/70 via-transparent to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                      <span className="font-mono-tech text-cyan-300">
                        Project {project.index}
                      </span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Clean Unboxed Technology Metadata (Zero-Pill Discipline) */}
                    <p className="pt-1 text-xs text-slate-400 leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/[0.07]">
                    {hasLiveUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-3.5 py-2.5 min-h-[40px] text-xs font-semibold text-white hover:bg-[#2b84ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openLinkEditor(project)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-3.5 py-2.5 min-h-[40px] text-xs font-semibold text-white hover:bg-[#2b84ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Set Demo Link</span>
                      </button>
                    )}

                    {hasGithubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 min-h-[40px] text-xs font-semibold text-slate-200 hover:border-[#1677FF]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openLinkEditor(project)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 min-h-[40px] text-xs font-semibold text-slate-200 hover:border-[#1677FF]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                        <span>Set GitHub</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openLinkEditor(project)}
                      title={`Edit URLs for ${project.title}`}
                      aria-label={`Edit project links for ${project.title}`}
                      className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2.5 min-h-[40px] min-w-[40px] text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                    >
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Inline Editable Project URL Modal */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-project-links-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0B1120] p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-cyan-300">Editable Project Links</p>
                <h3
                  id="edit-project-links-title"
                  className="font-display text-xl font-semibold text-white mt-0.5"
                >
                  {editingProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLinks} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="demo-url-input" className="block text-xs font-medium text-slate-300">
                  Live Demo URL (placeholder until configured)
                </label>
                <input
                  id="demo-url-input"
                  type="url"
                  value={draftDemoUrl}
                  onChange={(e) => setDraftDemoUrl(e.target.value)}
                  placeholder="https://your-project-demo.vercel.app"
                  className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="github-url-input" className="block text-xs font-medium text-slate-300">
                  GitHub Repository URL
                </label>
                <input
                  id="github-url-input"
                  type="url"
                  value={draftGithubUrl}
                  onChange={(e) => setDraftGithubUrl(e.target.value)}
                  placeholder="https://github.com/your-username/repository"
                  className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1677FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2b84ff] transition-colors"
                >
                  Save Links
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
