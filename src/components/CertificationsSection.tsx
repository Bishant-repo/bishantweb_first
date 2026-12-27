import { useState } from 'react';
import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { LightboxPayload } from './LightboxModal';

interface CertificationsSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const FILTERS = [
  'All',
  'Cloud & Infrastructure',
  'Project Management',
  'Software & Systems',
  'In Preparation',
] as const;

export function CertificationsSection({ onOpenLightbox }: CertificationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');

  const items =
    activeFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeFilter);

  return (
    <section id="certifications" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
              CERTIFICATIONS &amp; PROFESSIONAL DEVELOPMENT
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Verified Credentials &amp; Ongoing Cloud Mastery.
            </h2>
            <div className="gold-rule mt-4 w-16" />
            <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
              Filter by focus area or open any certificate to inspect the full credential and verification details. Active exam preparation is clearly distinguished from completed certifications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`cert-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => setActiveFilter(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  activeFilter === cat
                    ? 'bg-[#D1B26F] text-[#1C1C1E]'
                    : 'border border-[#4A4A4F] bg-[#2E2E32]/70 text-[#C4C4CA] hover:border-[#D1B26F]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cert) => {
            const isPrep = cert.status === 'In Preparation';

            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`glass-panel group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
                  isPrep ? 'border-[#D1B26F]/45' : 'hover:border-[#D1B26F]/55'
                }`}
              >
                {cert.image ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        title: cert.title,
                        subtitle: `${cert.issuer} · ${cert.date}`,
                        description: cert.summary,
                        images: [{ src: cert.image!, caption: `${cert.title} — ${cert.issuer}` }],
                        externalUrl: cert.verifyUrl,
                        externalLabel: 'Verify on Coursera',
                      })
                    }
                    className="relative aspect-[16/11] w-full cursor-pointer overflow-hidden border-b border-[#4A4A4F]/45 bg-[#18181A] p-3 text-left"
                    aria-label={`Open ${cert.title} certificate preview`}
                  >
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-[#242428] p-1.5">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full rounded object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute right-4 bottom-4 rounded-full border border-[#4A4A4F] bg-[#1C1C1E]/90 px-2.5 py-1 text-[11px] font-medium text-[#D1B26F] backdrop-blur-md">
                      Inspect
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/11] flex-col items-center justify-center border-b border-[#4A4A4F]/45 bg-[#18181A] p-6 text-center">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#D1B26F] uppercase">
                      {isPrep ? 'IN PREPARATION' : 'CREDENTIAL'}
                    </span>
                    <p className="font-editorial mt-2 text-2xl font-semibold text-[#F5F5F5]">
                      {cert.shortName}
                    </p>
                    <div className="gold-rule mt-2.5 w-10" />
                    <p className="mt-2.5 text-xs text-[#A8A8B0]">
                      {isPrep
                        ? 'Ongoing Apprenticeship · Exam Not Yet Taken'
                        : 'Verified Professional Credential'}
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`font-semibold tracking-wider uppercase ${
                        isPrep ? 'text-[#DFC58A]' : 'text-[#D1B26F]'
                      }`}
                    >
                      {cert.status}
                    </span>
                    <span className="text-[#A8A8B0]">{cert.date}</span>
                  </div>

                  <h3 className="font-display mt-3 text-base font-semibold leading-snug text-[#F5F5F5]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#D1B26F]/90">{cert.issuer}</p>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#C4C4CA] sm:text-[13px]">
                    {cert.summary}
                  </p>

                  {cert.verifyUrl && (
                    <div className="mt-4 border-t border-[#4A4A4F]/40 pt-3">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#D1B26F] hover:text-[#DFC58A]"
                      >
                        Verify Official Credential ↗
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
