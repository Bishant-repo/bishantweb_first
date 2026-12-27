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
        {/* Section Header + Category Filters */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-700 uppercase">
              FEATURED PROJECTS
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Practical Solutions Built Across Cloud, Research &amp; Venture.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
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
                    ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/25'
                    : 'border border-sky-100 bg-white/90 text-slate-600 hover:border-sky-300 hover:text-slate-900'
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
              className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/80 hover:shadow-[0_24px_48px_-20px_rgba(2,132,199,0.22)]"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-sky-50">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5">
                  <span className="rounded-full border border-white/75 bg-white/88 px-3 py-1 text-[11px] font-semibold text-sky-800 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {project.name}
                  </h3>
                </div>
                <p className="mt-1 text-xs font-semibold text-sky-700">{project.tagline}</p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {project.overview}
                </p>

                <div className="mt-4 rounded-2xl border border-sky-100/80 bg-sky-50/50 px-3.5 py-2.5 text-xs">
                  <p className="font-semibold text-slate-800">Role &amp; Status</p>
                  <p className="mt-0.5 text-slate-600">{project.role}</p>
                  <p className="mt-1 font-medium text-sky-700">{project.status}</p>
                </div>

                {/* Tech stack */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    id={`project-case-study-${project.id}`}
                    onClick={() => setActiveProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-sky-700 transition-colors hover:text-sky-900"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>View Case Study</span>
                  </button>

                  {project.externalLinks[0] && (
                    <a
                      href={project.externalLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-sky-700"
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
            className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white"
          >
            <span>Explore All Projects on GitHub</span>
            <ExternalLink className="h-4 w-4 text-sky-600" />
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md sm:p-6"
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
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                    {activeProject.category}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold text-slate-900">
                    {activeProject.name}
                  </h3>
                  <p className="text-sm text-slate-500">{activeProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50">
                  <img
                    src={activeProject.secondaryImage || activeProject.coverImage}
                    alt={`${activeProject.name} detailed preview`}
                    className="max-h-[380px] w-full object-contain bg-white"
                  />
                </div>

                {activeProject.metrics && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {activeProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-sky-100 bg-sky-50/55 px-4 py-3 text-center"
                      >
                        <p className="font-display text-base font-bold text-sky-800">{m.value}</p>
                        <p className="mt-0.5 text-xs text-slate-600">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="font-display text-sm font-bold tracking-wide text-slate-900 uppercase">
                    Overview &amp; Problem Approach
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeProject.problemAndApproach}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Role &amp; Contribution</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">{activeProject.role}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Current Status</p>
                    <p className="mt-1 text-sm font-medium text-sky-700">{activeProject.status}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">Technology Stack</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-sky-100 bg-sky-50/70 px-3 py-1 text-xs font-medium text-sky-900"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
                {activeProject.externalLinks.map((link) =>
                  link.url.startsWith('#') ? (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => jumpToAnchor(link.url)}
                      className="cursor-pointer rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-50"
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
                          ? 'bg-sky-600 text-white hover:bg-sky-700'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-300'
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
