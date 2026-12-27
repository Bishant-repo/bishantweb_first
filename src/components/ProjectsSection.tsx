import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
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
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
              FEATURED PROJECTS
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Practical Solutions Built Across Cloud, Research &amp; Venture.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Selected engineering builds, infrastructure labs, and entrepreneurial products connecting technical systems with real-world utility.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-400 text-slate-950 shadow-sm shadow-sky-400/25'
                    : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/50 hover:text-white'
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
              className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/45 hover:shadow-[0_26px_54px_-22px_rgba(14,165,233,0.28)]"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091120]/70 via-transparent to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="rounded-full border border-slate-700/70 bg-slate-950/80 px-3 py-1 text-[11px] font-semibold text-sky-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-slate-50">
                  {project.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-sky-300">{project.tagline}</p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.overview}
                </p>

                <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/55 px-3.5 py-2.5 text-xs">
                  <p className="font-semibold text-slate-200">Role &amp; Status</p>
                  <p className="mt-0.5 text-slate-400">{project.role}</p>
                  <p className="mt-1 font-medium text-sky-300">{project.status}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800/90 pt-4">
                  <button
                    type="button"
                    id={`project-case-study-${project.id}`}
                    onClick={() => setActiveProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>View Case Study</span>
                  </button>

                  {project.externalLinks[0] && (
                    <a
                      href={project.externalLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors hover:text-sky-300"
                    >
                      <span>{project.externalLinks[0].label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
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
            className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-slate-800/90"
          >
            <span>Explore All Projects on GitHub</span>
            <ExternalLink className="h-4 w-4 text-sky-400" />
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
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
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-700/70 bg-[#0A1324] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-5">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                    {activeProject.category}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold text-slate-50">
                    {activeProject.name}
                  </h3>
                  <p className="text-sm text-slate-400">{activeProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-white/95 p-2">
                  <img
                    src={activeProject.secondaryImage || activeProject.coverImage}
                    alt={`${activeProject.name} detailed preview`}
                    className="max-h-[380px] w-full rounded-xl object-contain"
                  />
                </div>

                {activeProject.metrics && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {activeProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-sky-400/20 bg-sky-400/10 px-4 py-3 text-center"
                      >
                        <p className="font-display text-base font-bold text-sky-300">{m.value}</p>
                        <p className="mt-0.5 text-xs text-slate-300">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="font-display text-sm font-bold tracking-wide text-slate-100 uppercase">
                    Overview &amp; Problem Approach
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeProject.problemAndApproach}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase">Role &amp; Contribution</p>
                    <p className="mt-1 text-sm font-medium text-slate-200">{activeProject.role}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase">Current Status</p>
                    <p className="mt-1 text-sm font-medium text-sky-300">{activeProject.status}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase">Technology Stack</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 bg-[#070E1B] px-6 py-4">
                {activeProject.externalLinks.map((link) =>
                  link.url.startsWith('#') ? (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => jumpToAnchor(link.url)}
                      className="cursor-pointer rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-400/20"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        link.primary
                          ? 'bg-sky-400 text-slate-950 hover:bg-sky-300'
                          : 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-400/50'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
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
