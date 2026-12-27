import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Clock, Expand, ExternalLink, ShieldCheck } from 'lucide-react';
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
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-700 uppercase">
              CERTIFICATIONS &amp; PROFESSIONAL DEVELOPMENT
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Verified Credentials &amp; Ongoing Cloud Mastery.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Filter by focus area or open any certificate to inspect the full credential and verification details. Active exam preparation is always distinguished from completed certifications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`cert-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => setActiveFilter(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/20'
                    : 'border border-sky-100 bg-white/90 text-slate-600 hover:border-sky-300'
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
                className={`glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 ${
                  isPrep ? 'border-amber-200/80' : 'hover:border-sky-300/80'
                }`}
              >
                {/* Preview Surface */}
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
                    className="relative aspect-[16/11] w-full cursor-pointer overflow-hidden border-b border-sky-100/70 bg-white p-3 text-left"
                    aria-label={`Open ${cert.title} certificate preview`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      <Expand className="h-3 w-3 text-sky-300" />
                      <span>Inspect</span>
                    </span>
                  </button>
                ) : (
                  <div
                    className={`flex aspect-[16/11] flex-col items-center justify-center border-b p-6 text-center ${
                      isPrep
                        ? 'border-amber-100 bg-gradient-to-br from-amber-50/80 via-white to-sky-50/50'
                        : 'border-sky-100 bg-gradient-to-br from-sky-50/80 via-white to-cyan-50/60'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isPrep
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {isPrep ? <Clock className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
                    </span>
                    <p className="font-display mt-3 text-sm font-bold text-slate-900">
                      {cert.shortName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {isPrep
                        ? 'Ongoing Apprenticeship · Exam Not Yet Taken'
                        : 'Verified Professional Credential'}
                    </p>
                  </div>
                )}

                {/* Details */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isPrep
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      {isPrep ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <BadgeCheck className="h-3 w-3" />
                      )}
                      {cert.status}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{cert.date}</span>
                  </div>

                  <h3 className="font-display mt-3 text-base font-bold leading-snug text-slate-900">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-sky-700">{cert.issuer}</p>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {cert.summary}
                  </p>

                  {cert.verifyUrl && (
                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900"
                      >
                        <span>Verify Official Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" />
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
