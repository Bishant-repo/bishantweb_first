import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import type { LightboxPayload } from './LightboxModal';

interface ExperienceSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ExperienceSection({ onOpenLightbox }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_ITEMS[0].id);

  return (
    <section id="experience" className="cloudscape-section-soft relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
            PROFESSIONAL EXPERIENCE
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
            From Infrastructure Foundations to Venture Leadership.
          </h2>
          <div className="gold-rule mt-4 w-16" />
          <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
            Select any milestone below to inspect responsibilities, cloud &amp; systems exposure, and verified supporting documentation.
          </p>
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative mt-12 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-2 w-px bg-gradient-to-b from-[#D1B26F] via-[#4A4A4F] to-transparent sm:left-3"
          />

          <div className="space-y-4">
            {EXPERIENCE_ITEMS.map((item) => {
              const isExpanded = expandedId === item.id;
              const isOngoingApprenticeship = item.id === 'adex-aws-apprentice';

              return (
                <article key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 top-7 h-3.5 w-3.5 rounded-full border transition-colors sm:-left-10 ${
                      isExpanded
                        ? 'border-[#D1B26F] bg-[#D1B26F]'
                        : 'border-[#D1B26F]/60 bg-[#1C1C1E]'
                    }`}
                  />

                  <div
                    className={`glass-panel overflow-hidden rounded-2xl transition-colors duration-300 ${
                      isExpanded
                        ? 'border-[#D1B26F]/55'
                        : 'hover:border-[#D1B26F]/35'
                    }`}
                  >
                    <button
                      type="button"
                      id={`timeline-toggle-${item.id}`}
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left sm:p-7"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span className="font-semibold tracking-wide text-[#D1B26F] uppercase">
                            {item.period}
                          </span>
                          {item.status && (
                            <>
                              <span className="text-[#4A4A4F]">·</span>
                              <span
                                className={
                                  isOngoingApprenticeship
                                    ? 'rounded-full border border-[#D1B26F]/45 bg-[#D1B26F]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#DFC58A]'
                                    : 'text-[#A8A8B0]'
                                }
                              >
                                {item.status}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                          {item.role}
                        </h3>

                        <p className="text-sm text-[#B5B5BD]">
                          <span className="font-medium text-[#F5F5F5]">{item.organization}</span>
                          <span className="mx-2 text-[#4A4A4F]">—</span>
                          <span className="text-[#A8A8B0]">{item.location}</span>
                        </p>
                      </div>

                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#4A4A4F] text-sm font-medium transition-colors ${
                          isExpanded
                            ? 'border-[#D1B26F] text-[#D1B26F]'
                            : 'text-[#A8A8B0]'
                        }`}
                      >
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#4A4A4F]/45 px-6 pt-5 pb-6 sm:px-7 sm:pb-7">
                            <p className="text-sm leading-relaxed text-[#C4C4CA] sm:text-[15px]">
                              {item.summary}
                            </p>

                            <ul className="mt-4 space-y-2.5">
                              {item.highlights.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-3 text-sm leading-relaxed text-[#C4C4CA]">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D1B26F]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {item.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-[#4A4A4F]/80 bg-[#1C1C1E]/85 px-3 py-1 text-xs text-[#D0D0D6]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-4">
                              {item.website && (
                                <a
                                  href={item.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded-full bg-[#D1B26F] px-4 py-2 text-xs font-semibold text-[#1C1C1E] transition-colors hover:bg-[#DFC58A]"
                                >
                                  Visit {item.organization} ↗
                                </a>
                              )}

                              {item.evidenceImage && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenLightbox({
                                      title: `${item.role} — ${item.organization}`,
                                      subtitle: item.period,
                                      description: item.summary,
                                      images: [
                                        {
                                          src: item.evidenceImage!,
                                          caption: item.evidenceCaption || item.organization,
                                        },
                                      ],
                                    })
                                  }
                                  className="cursor-pointer rounded-full border border-[#4A4A4F] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#D1B26F] hover:text-[#D1B26F]"
                                >
                                  View Supporting Visual
                                </button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
