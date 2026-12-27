import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Code2, FlaskConical, FolderKanban } from 'lucide-react';
import { EXPERTISE_DOMAINS } from '../data/portfolioData';

const DOMAIN_ICONS = {
  'cloud-infrastructure': Cloud,
  'development-systems': Code2,
  'technology-management': FolderKanban,
  'research-innovation': FlaskConical,
} as const;

export function ExpertiseSection() {
  const [focusedDomainId, setFocusedDomainId] = useState<string>('all');

  const domains =
    focusedDomainId === 'all'
      ? EXPERTISE_DOMAINS
      : EXPERTISE_DOMAINS.filter((d) => d.id === focusedDomainId);

  return (
    <section id="expertise" className="cloudscape-section-soft relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
              EXPERTISE &amp; CAPABILITIES
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              An Interdisciplinary Toolkit Built Through Practice.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Organized by domain and real-world context—highlighting verified credentials, hands-on projects, and active learning tracks rather than arbitrary skill percentages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFocusedDomainId('all')}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                focusedDomainId === 'all'
                  ? 'bg-white text-slate-950'
                  : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/50'
              }`}
            >
              All Domains
            </button>
            {EXPERTISE_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => setFocusedDomainId(domain.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  focusedDomainId === domain.id
                    ? 'bg-sky-400 text-slate-950 shadow-sm shadow-sky-400/20'
                    : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/50'
                }`}
              >
                {domain.title}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Capability Grid */}
        <div
          className={`mt-12 grid gap-6 ${
            domains.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {domains.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id as keyof typeof DOMAIN_ICONS] || Cloud;
            return (
              <motion.div
                key={domain.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="glass-panel rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-500 text-slate-950 shadow-sm shadow-sky-500/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                      {domain.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {domain.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {domain.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 transition-all duration-200 hover:border-sky-400/40"
                    >
                      <p className="font-display text-sm font-bold text-slate-100">
                        {skill.name}
                      </p>
                      <p className="mt-1 inline-block rounded-full bg-sky-400/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                        {skill.context}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {skill.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
