import { ChangeEvent, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface PortfolioEditorDrawerProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onChange: (updated: PortfolioData) => void;
  onReset: () => void;
}

type EditorTab = 'hero' | 'about' | 'projects' | 'journey' | 'contact';

export function PortfolioEditorDrawer({
  open,
  data,
  onClose,
  onChange,
  onReset,
}: PortfolioEditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('hero');

  if (!open) return null;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...data,
          hero: { ...data.hero, profilePhotoUrl: reader.result },
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ajay-varhade-portfolio-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: Array<{ id: EditorTab; label: string }> = [
    { id: 'hero', label: 'Hero & Photo' },
    { id: 'about', label: 'About & Edu' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-editor-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-white/15 bg-[#05070D] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-cyan-300">Live Content Customizer</p>
            <h2 id="portfolio-editor-title" className="font-display text-lg font-bold text-white">
              Edit Portfolio Sections
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white hover:border-white/25 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-white/[0.08] px-6 py-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#1677FF] text-white'
                  : 'bg-[#0B1120] text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'hero' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Status Label</label>
                <input
                  type="text"
                  value={data.hero.statusLabel}
                  onChange={(e) =>
                    onChange({ ...data, hero: { ...data.hero, statusLabel: e.target.value } })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Main Heading</label>
                <input
                  type="text"
                  value={data.hero.heading}
                  onChange={(e) =>
                    onChange({ ...data, hero: { ...data.hero, heading: e.target.value } })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  Professional Title
                </label>
                <input
                  type="text"
                  value={data.hero.professionalTitle}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      hero: { ...data.hero, professionalTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Tagline</label>
                <textarea
                  rows={2}
                  value={data.hero.tagline}
                  onChange={(e) =>
                    onChange({ ...data, hero: { ...data.hero, tagline: e.target.value } })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                <label className="block text-xs font-medium text-slate-300">
                  Profile Photograph (Upload or Paste Image URL)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-xs font-medium text-cyan-300 hover:border-[#1677FF]/60 transition-colors">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {data.hero.profilePhotoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onChange({ ...data, hero: { ...data.hero, profilePhotoUrl: '' } })
                      }
                      className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
                <input
                  type="url"
                  value={
                    data.hero.profilePhotoUrl.startsWith('data:')
                      ? ''
                      : data.hero.profilePhotoUrl
                  }
                  onChange={(e) =>
                    onChange({ ...data, hero: { ...data.hero, profilePhotoUrl: e.target.value } })
                  }
                  placeholder="Or paste hosted photo URL (https://...)"
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">About Heading</label>
                <input
                  type="text"
                  value={data.about.heading}
                  onChange={(e) =>
                    onChange({ ...data, about: { ...data.about, heading: e.target.value } })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              {data.about.paragraphs.map((p, idx) => (
                <div key={idx} className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    About Paragraph {idx + 1}
                  </label>
                  <textarea
                    rows={3}
                    value={p}
                    onChange={(e) => {
                      const nextParagraphs = [...data.about.paragraphs];
                      nextParagraphs[idx] = e.target.value;
                      onChange({
                        ...data,
                        about: { ...data.about, paragraphs: nextParagraphs },
                      });
                    }}
                    className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                </div>
              ))}

              <div className="space-y-3 pt-3 border-t border-white/[0.08]">
                <p className="text-xs font-medium text-cyan-300">Education Details</p>
                <input
                  type="text"
                  value={data.education.institution}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      education: { ...data.education, institution: e.target.value },
                    })
                  }
                  placeholder="Institution"
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
                <input
                  type="text"
                  value={data.education.degree}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      education: { ...data.education, degree: e.target.value },
                    })
                  }
                  placeholder="Degree"
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={data.education.year}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        education: { ...data.education, year: e.target.value },
                      })
                    }
                    placeholder="Year"
                    className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={data.education.division}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        education: { ...data.education, division: e.target.value },
                      })
                    }
                    placeholder="Division"
                    className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={data.education.location}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      education: { ...data.education, location: e.target.value },
                    })
                  }
                  placeholder="Location"
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              {data.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-white/[0.08] bg-[#0B1120] p-4 space-y-3"
                >
                  <p className="text-xs font-medium text-cyan-300">Project {project.index}</p>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...project, title: e.target.value };
                      onChange({ ...data, projects: next });
                    }}
                    className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={project.description}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...project, description: e.target.value };
                      onChange({ ...data, projects: next });
                    }}
                    className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                  <input
                    type="url"
                    value={project.liveDemoUrl}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...project, liveDemoUrl: e.target.value };
                      onChange({ ...data, projects: next });
                    }}
                    placeholder="Live Demo URL (https://...)"
                    className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                  />
                  <input
                    type="url"
                    value={project.githubUrl}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...project, githubUrl: e.target.value };
                      onChange({ ...data, projects: next });
                    }}
                    placeholder="GitHub Repo URL (https://github.com/...)"
                    className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'journey' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-cyan-300">Beyond the Classroom Timeline</p>
                {data.achievements.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/[0.08] bg-[#0B1120] p-4 space-y-2.5"
                  >
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...data.achievements];
                        next[idx] = { ...item, title: e.target.value };
                        onChange({ ...data, achievements: next });
                      }}
                      className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...data.achievements];
                        next[idx] = { ...item, description: e.target.value };
                        onChange({ ...data, achievements: next });
                      }}
                      className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-xs text-white focus:border-[#1677FF] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-3 border-t border-white/[0.08]">
                <p className="text-xs font-medium text-cyan-300">Learning Roadmap Tracks</p>
                {data.roadmap.map((track, idx) => (
                  <div
                    key={track.id}
                    className="rounded-xl border border-white/[0.08] bg-[#0B1120] p-4 space-y-2"
                  >
                    <input
                      type="text"
                      value={track.title}
                      onChange={(e) => {
                        const next = [...data.roadmap];
                        next[idx] = { ...track, title: e.target.value };
                        onChange({ ...data, roadmap: next });
                      }}
                      className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={track.summary}
                      onChange={(e) => {
                        const next = [...data.roadmap];
                        next[idx] = { ...track, summary: e.target.value };
                        onChange({ ...data, roadmap: next });
                      }}
                      className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3 py-2 text-xs text-white focus:border-[#1677FF] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Email Address</label>
                <input
                  type="email"
                  value={data.contact.email}
                  onChange={(e) =>
                    onChange({ ...data, contact: { ...data.contact, email: e.target.value } })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">LinkedIn Display Label</label>
                <input
                  type="text"
                  value={data.contact.linkedinLabel}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, linkedinLabel: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={data.contact.linkedinUrl}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, linkedinUrl: e.target.value },
                    })
                  }
                  placeholder="https://linkedin.com/in/..."
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">GitHub Display Label</label>
                <input
                  type="text"
                  value={data.contact.githubLabel}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, githubLabel: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">GitHub Profile URL</label>
                <input
                  type="url"
                  value={data.contact.githubUrl}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, githubUrl: e.target.value },
                    })
                  }
                  placeholder="https://github.com/..."
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  Instagram Handle (Optional)
                </label>
                <input
                  type="text"
                  value={data.contact.instagramLabel}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, instagramLabel: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  Instagram Profile URL (Optional)
                </label>
                <input
                  type="url"
                  value={data.contact.instagramUrl}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      contact: { ...data.contact, instagramUrl: e.target.value },
                    })
                  }
                  placeholder="https://instagram.com/..."
                  className="w-full rounded-lg border border-white/15 bg-[#0B1120] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4 bg-[#0B1120]">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-2 text-xs font-medium text-cyan-300 hover:bg-cyan-400/20 transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export Config</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#1677FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2b84ff] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
