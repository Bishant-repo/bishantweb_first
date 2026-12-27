import { useState } from 'react';
import { motion } from 'framer-motion';
import { EXPERTISE_DOMAINS } from '../data/portfolioData';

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
            <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
              EXPERTISE &amp; CAPABILITIES
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              An Interdisciplinary Toolkit Built Through Practice.
            </h2>
            <div className="gold-rule mt-4 w-16" />
            <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
              Organized by domain and real-world context—highlighting verified credentials, hands-on projects, and active learning tracks rather than arbitrary skill percentages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFocusedDomainId('all')}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                focusedDomainId === 'all'
                  ? 'bg-[#D1B26F] text-[#1C1C1E]'
                  : 'border border-[#4A4A4F] bg-[#2E2E32]/70 text-[#C4C4CA] hover:border-[#D1B26F]/60'
              }`}
            >
              All Domains
            </button>
            {EXPERTISE_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => setFocusedDomainId(domain.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  focusedDomainId === domain.id
                    ? 'bg-[#D1B26F] text-[#1C1C1E]'
                    : 'border border-[#4A4A4F] bg-[#2E2E32]/70 text-[#C4C4CA] hover:border-[#D1B26F]/60'
                }`}
              >
                {domain.title}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Capability Grid (editorial numbering, zero decorative icons) */}
        <div
          className={`mt-12 grid gap-6 ${
            domains.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {domains.map((domain, idx) => (
            <motion.div
              key={domain.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-panel rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-baseline gap-3 border-b border-[#4A4A4F]/45 pb-4">
                <span className="font-editorial text-2xl font-semibold text-[#D1B26F]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                    {domain.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A8A8B0]">
                    {domain.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {domain.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-[#4A4A4F]/55 bg-[#1C1C1E]/80 p-3.5 transition-colors duration-200 hover:border-[#D1B26F]/50"
                  >
                    <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                      {skill.name}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#D1B26F]">
                      {skill.context}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A8A8B0]">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
