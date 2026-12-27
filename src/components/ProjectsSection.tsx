import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { FEATURED_PROJECTS, SITE_CONFIG, type ProjectItem } from '../data/portfolioData';

const CATEGORIES = [
  'All',
  'Sustainability & Research',
  'Cloud & Infrastructure',
  'Entrepreneurship & Web',
] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  const jumpToAnchor = (url: string) => {
    setActiveProject(null);
    const id = url.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
              FEATURED PROJECTS
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Practical Solutions Built Across Cloud, Research &amp; Venture.
            </h2>
            <div className="gold-rule mt-4 w-16" />
            <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
              Selected engineering builds, infrastructure labs, and entrepreneurial products connecting technical systems with real-world utility.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#D1B26F] text-[#1C1C1E]'
                    : 'border border-[#4A4A4F] bg-[#2E2E32]/70 text-[#C4C4CA] hover:border-[#D1B26F]/60 hover:text-[#F5F5F5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D1B26F]/55"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#151517]">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1C1E]/75 via-transparent to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="rounded-full border border-[#4A4A4F]/80 bg-[#1C1C1E]/85 px-3 py-1 text-[11px] font-medium text-[#D1B26F] backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  {project.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#D1B26F]">{project.tagline}</p>

                <p className="mt-3 text-sm leading-relaxed text-[#C4C4CA]">
                  {project.overview}
                </p>

                <div className="mt-4 rounded-xl border border-[#4A4A4F]/50 bg-[#1C1C1E]/75 px-3.5 py-3 text-xs">
                  <p className="font-semibold text-[#F5F5F5]">Role &amp; Status</p>
                  <p className="mt-0.5 text-[#A8A8B0]">{project.role}</p>
                  <p className="mt-1 font-medium text-[#D1B26F]">{project.status}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#4A4A4F]/70 bg-[#1C1C1E]/80 px-2.5 py-0.5 text-[11px] text-[#D0D0D6]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="rounded-full bg-[#2E2E32] px-2.5 py-0.5 text-[11px] text-[#A8A8B0]">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#4A4A4F]/45 pt-4">
                  <button
                    type="button"
                    id={`project-case-study-${project.id}`}
                    onClick={() => setActiveProject(project)}
                    className="cursor-pointer text-xs font-semibold tracking-wide text-[#D1B26F] transition-colors hover:text-[#DFC58A]"
                  >
                    View Case Study →
                  </button>

                  {project.externalLinks[0] && (
                    <a
                      href={project.externalLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#C4C4CA] transition-colors hover:text-[#F5F5F5]"
                    >
                      {project.externalLinks[0].label} ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explore All Projects CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            id="explore-all-projects-btn"
            className="rounded-full border border-[#4A4A4F] bg-[#2E2E32]/85 px-6 py-3.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#D1B26F] hover:text-[#D1B26F]"
          >
            Explore All Projects on GitHub ↗
          </a>
        </div>
      </div>

      {/* Case Study Drawer / Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.name} Case Study`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#4A4A4F] bg-[#1C1C1E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#2E2E32] px-6 py-5">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D1B26F] uppercase">
                    {activeProject.category}
                  </span>
                  <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#F5F5F5]">
                    {activeProject.name}
                  </h3>
                  <p className="text-sm text-[#A8A8B0]">{activeProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#4A4A4F] bg-[#2E2E32] text-[#F5F5F5] hover:border-[#D1B26F] hover:text-[#D1B26F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                <div className="overflow-hidden rounded-xl border border-[#2E2E32] bg-[#242428] p-2">
                  <img
                    src={activeProject.secondaryImage || activeProject.coverImage}
                    alt={`${activeProject.name} detailed preview`}
                    className="max-h-[380px] w-full rounded-lg object-contain"
                  />
                </div>

                {activeProject.metrics && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {activeProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-[#D1B26F]/30 bg-[#2E2E32]/75 px-4 py-3 text-center"
                      >
                        <p className="font-display text-base font-semibold text-[#D1B26F]">{m.value}</p>
                        <p className="mt-0.5 text-xs text-[#B5B5BD]">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="font-display text-xs font-semibold tracking-[0.18em] text-[#D1B26F] uppercase">
                    Overview &amp; Problem Approach
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4C4CA]">
                    {activeProject.problemAndApproach}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#4A4A4F]/50 bg-[#242428] p-4">
                    <p className="text-[11px] font-semibold tracking-wider text-[#A8A8B0] uppercase">
                      Role &amp; Contribution
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F5F5F5]">{activeProject.role}</p>
                  </div>
                  <div className="rounded-xl border border-[#4A4A4F]/50 bg-[#242428] p-4">
                    <p className="text-[11px] font-semibold tracking-wider text-[#A8A8B0] uppercase">
                      Current Status
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#D1B26F]">{activeProject.status}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#A8A8B0] uppercase">
                    Technology Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#4A4A4F] bg-[#2E2E32] px-3 py-1 text-xs text-[#F5F5F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#2E2E32] bg-[#18181A] px-6 py-4">
                {activeProject.externalLinks.map((link) =>
                  link.url.startsWith('#') ? (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => jumpToAnchor(link.url)}
                      className="cursor-pointer rounded-full border border-[#D1B26F]/50 px-4 py-2 text-xs font-semibold text-[#D1B26F] hover:bg-[#D1B26F]/15"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        link.primary
                          ? 'bg-[#D1B26F] text-[#1C1C1E] hover:bg-[#DFC58A]'
                          : 'border border-[#4A4A4F] bg-[#2E2E32] text-[#F5F5F5] hover:border-[#D1B26F]'
                      }`}
                    >
                      {link.label} ↗
                    </a>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
