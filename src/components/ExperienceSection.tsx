import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronDown, ExternalLink, Image as ImageIcon, MapPin } from 'lucide-react';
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
          <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
            PROFESSIONAL EXPERIENCE
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
            From Infrastructure Foundations to Venture Leadership.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Select any milestone below to inspect responsibilities, cloud &amp; systems exposure, and verified supporting documentation.
          </p>
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative mt-12 pl-7 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-2.5 w-px bg-gradient-to-b from-sky-400 via-sky-400/30 to-transparent sm:left-3.5"
          />

          <div className="space-y-5">
            {EXPERIENCE_ITEMS.map((item) => {
              const isExpanded = expandedId === item.id;
              const isOngoingApprenticeship = item.id === 'adex-aws-apprentice';

              return (
                <article key={item.id} className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors sm:-left-10 ${
                      isExpanded
                        ? 'border-sky-400 bg-sky-400 shadow-[0_0_0_5px_rgba(56,189,248,0.18)]'
                        : 'border-sky-400/60 bg-[#050912]'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${isExpanded ? 'bg-slate-950' : 'bg-sky-400'}`} />
                  </span>

                  <div
                    className={`glass-panel overflow-hidden rounded-3xl transition-all duration-300 ${
                      isExpanded
                        ? 'border-sky-400/45 shadow-[0_24px_50px_-20px_rgba(14,165,233,0.22)]'
                        : 'hover:border-slate-600'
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
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-300">
                            <Briefcase className="h-3 w-3" />
                            {item.period}
                          </span>
                          {item.status && (
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                isOngoingApprenticeship
                                  ? 'border border-amber-400/35 bg-amber-400/12 text-amber-300'
                                  : 'bg-slate-800/90 text-slate-300'
                              }`}
                            >
                              {item.status}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                          {item.role}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-300">
                          <span className="text-sky-300">{item.organization}</span>
                          <span className="text-slate-600">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <MapPin className="h-3.5 w-3.5" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-400 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180 border-sky-400/50 text-sky-300' : ''
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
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
                          <div className="border-t border-slate-800/90 px-6 pt-5 pb-6 sm:px-7 sm:pb-7">
                            <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                              {item.summary}
                            </p>

                            <ul className="mt-4 space-y-2.5">
                              {item.highlights.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {item.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-slate-700/80 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-200"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="mt-5 flex flex-wrap items-center gap-3">
                              {item.website && (
                                <a
                                  href={item.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                                >
                                  <span>Visit {item.organization}</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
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
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-400/20"
                                >
                                  <ImageIcon className="h-3.5 w-3.5" />
                                  <span>View Supporting Visual</span>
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
