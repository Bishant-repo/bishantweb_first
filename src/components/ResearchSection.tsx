import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { RESEARCH_SHOWCASE } from '../data/portfolioData';
import type { LightboxPayload } from './LightboxModal';

interface ResearchSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ResearchSection({ onOpenLightbox }: ResearchSectionProps) {
  const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);

  return (
    <section id="research" className="cloudscape-section-soft relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
            RESEARCH &amp; ACADEMIC WORK
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Empirical Inquiry Into Sustainable Human–Computer Interaction.
          </h2>
          <div className="gold-rule mt-4 w-16" />
          <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
            Translating software engineering into rigorous user evaluation—measuring usability, mental models, and perceived environmental usefulness with real first-time participants.
          </p>
        </div>

        <div className="glass-panel mt-10 overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
          {/* Manuscript Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#4A4A4F]/50 pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full border border-[#D1B26F]/45 bg-[#D1B26F]/12 px-3.5 py-1 font-medium text-[#DFC58A]">
                {RESEARCH_SHOWCASE.manuscriptStatus}
              </span>
              <span className="rounded-full border border-[#4A4A4F] bg-[#1C1C1E]/80 px-3.5 py-1 text-[#C4C4CA]">
                Mixed-Methods Study (N = 32)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                id="research-preview-pdf-btn"
                onClick={() => setPdfPreviewOpen(true)}
                className="cursor-pointer rounded-full border border-[#4A4A4F] bg-[#1C1C1E]/75 px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#D1B26F] hover:text-[#D1B26F]"
              >
                Preview Manuscript PDF
              </button>
              <a
                href={RESEARCH_SHOWCASE.pdfPath}
                download="GreenTrack_Journal_Final.pdf"
                id="research-download-pdf-btn"
                className="rounded-full bg-[#D1B26F] px-4 py-2 text-xs font-semibold text-[#1C1C1E] transition-colors hover:bg-[#DFC58A]"
              >
                Download PDF
              </a>
            </div>
          </div>

          {/* Title & Meta */}
          <div className="mt-6">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#D1B26F] uppercase">
              {RESEARCH_SHOWCASE.area}
            </p>
            <h3 className="font-editorial mt-2 text-3xl font-semibold leading-snug text-[#F5F5F5] sm:text-[2.1rem]">
              {RESEARCH_SHOWCASE.title}
            </h3>
            <p className="mt-2 text-sm text-[#A8A8B0]">
              Author: <span className="font-medium text-[#F5F5F5]">{RESEARCH_SHOWCASE.author}</span>
            </p>
          </div>

          {/* Two-Column Body */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-[0.2em] text-[#D1B26F] uppercase">
                  Abstract
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C4C4CA] sm:text-[15px]">
                  {RESEARCH_SHOWCASE.abstract}
                </p>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold tracking-[0.2em] text-[#D1B26F] uppercase">
                  Evaluation Methodology
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {RESEARCH_SHOWCASE.methodology.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#C4C4CA]">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D1B26F]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {RESEARCH_SHOWCASE.keyFindings.map((finding, idx) => (
                  <div
                    key={finding.title}
                    className="rounded-xl border border-[#4A4A4F]/55 bg-[#1C1C1E]/80 p-4"
                  >
                    <span className="font-editorial text-sm font-semibold text-[#D1B26F]">
                      0{idx + 1}
                    </span>
                    <p className="font-display mt-1 text-sm font-semibold text-[#F5F5F5]">
                      {finding.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8A8B0]">
                      {finding.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Empirical Dimension Scores & Figures */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-xl border border-[#4A4A4F]/55 bg-[#1C1C1E]/80 p-5">
                <h4 className="font-display text-[11px] font-semibold tracking-[0.18em] text-[#D1B26F] uppercase">
                  Dimension Means (5-Point Likert, N = 32)
                </h4>
                <div className="mt-4 space-y-3.5">
                  {RESEARCH_SHOWCASE.dimensions.map((dim) => (
                    <div key={dim.label} className="border-b border-[#4A4A4F]/40 pb-3 last:border-b-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-medium text-[#F5F5F5]">{dim.label}</p>
                        <p className="font-display text-sm font-semibold text-[#D1B26F]">
                          M = {dim.mean.toFixed(2)}
                        </p>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#A8A8B0]">
                        SD = {dim.sd.toFixed(2)} · Cronbach&apos;s α = {dim.alpha} — {dim.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: 'GreenTrack Four-Tier Client–Server Architecture & Schema',
                      subtitle: 'Figure 1 — GreenTrack Research Manuscript',
                      images: [
                        {
                          src: RESEARCH_SHOWCASE.architectureImage,
                          caption: 'Fig. 1: Four-tier Flask/MySQL architecture and relational data flows.',
                        },
                        {
                          src: RESEARCH_SHOWCASE.resultsChartImage,
                          caption: 'Fig. 5: Mean scores with ±1 SD across all 19 evaluation items (N = 32).',
                        },
                      ],
                    })
                  }
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#4A4A4F]/65 bg-[#1C1C1E]/85 p-2.5 text-left transition-colors hover:border-[#D1B26F]/60"
                >
                  <div className="rounded-lg bg-[#242428] p-1.5">
                    <img
                      src={RESEARCH_SHOWCASE.architectureImage}
                      alt="GreenTrack four-tier architecture and relational data model"
                      loading="lazy"
                      className="h-36 w-full rounded object-contain"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span className="text-xs font-medium text-[#F5F5F5]">
                      Fig. 1 · System Architecture &amp; Schema
                    </span>
                    <span className="text-[11px] text-[#D1B26F]">Inspect</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: 'Empirical Evaluation Mean Ratings Across All 19 Likert Items (N = 32)',
                      subtitle: 'Figure 5 — GreenTrack Research Manuscript',
                      images: [
                        {
                          src: RESEARCH_SHOWCASE.resultsChartImage,
                          caption: 'Fig. 5: Item-level mean ratings (±1 SD) highlighting diagnostic outliers Q7 and Q17.',
                        },
                        {
                          src: RESEARCH_SHOWCASE.architectureImage,
                          caption: 'Fig. 1: Four-tier Flask/MySQL architecture and relational data flows.',
                        },
                      ],
                    })
                  }
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#4A4A4F]/65 bg-[#1C1C1E]/85 p-2.5 text-left transition-colors hover:border-[#D1B26F]/60"
                >
                  <div className="rounded-lg bg-[#242428] p-1.5">
                    <img
                      src={RESEARCH_SHOWCASE.resultsChartImage}
                      alt="Mean ratings and standard deviations across all 19 Likert items for GreenTrack"
                      loading="lazy"
                      className="h-40 w-full rounded object-contain"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span className="text-xs font-medium text-[#F5F5F5]">
                      Fig. 5 · Empirical Item Scores (N = 32)
                    </span>
                    <span className="text-[11px] text-[#D1B26F]">Inspect</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Keywords & Conference Transparency Note */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[#4A4A4F]/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {RESEARCH_SHOWCASE.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-[#4A4A4F]/70 bg-[#1C1C1E]/80 px-3 py-1 text-xs text-[#D0D0D6]"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A8A8B0]">
              {RESEARCH_SHOWCASE.conferenceNote}
            </p>
          </div>
        </div>
      </div>

      {/* Inline PDF Preview Modal */}
      <AnimatePresence>
        {pdfPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setPdfPreviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="GreenTrack Research Manuscript PDF Preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#4A4A4F] bg-[#1C1C1E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#2E2E32] px-6 py-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F5F5]">
                    GreenTrack Research Manuscript (PDF)
                  </h3>
                  <p className="text-xs text-[#A8A8B0]">{RESEARCH_SHOWCASE.manuscriptStatus}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={RESEARCH_SHOWCASE.pdfPath}
                    download="GreenTrack_Journal_Final.pdf"
                    className="rounded-full bg-[#D1B26F] px-4 py-2 text-xs font-semibold text-[#1C1C1E] hover:bg-[#DFC58A]"
                  >
                    Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setPdfPreviewOpen(false)}
                    aria-label="Close PDF preview"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#4A4A4F] bg-[#2E2E32] text-[#F5F5F5] hover:border-[#D1B26F]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={RESEARCH_SHOWCASE.pdfPath}
                title="GreenTrack Research Manuscript PDF"
                className="h-full w-full flex-1 bg-[#151517]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
