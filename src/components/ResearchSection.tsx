import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Download, Expand, FileText, Info, X } from 'lucide-react';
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
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-700 uppercase">
            RESEARCH &amp; ACADEMIC WORK
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Empirical Inquiry Into Sustainable Human–Computer Interaction.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Translating software engineering into rigorous user evaluation—measuring usability, mental models, and perceived environmental usefulness with real first-time participants.
          </p>
        </motion.div>

        {/* Main Research Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="glass-panel mt-10 overflow-hidden rounded-[32px] p-6 sm:p-8 lg:p-10"
        >
          {/* Manuscript Status Banner (Transparent pre-publication status) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800">
                <Info className="h-3.5 w-3.5" />
                {RESEARCH_SHOWCASE.manuscriptStatus}
              </span>
              <span className="rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-sky-700">
                Mixed-Methods Empirical Study (N = 32)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                id="research-preview-pdf-btn"
                onClick={() => setPdfPreviewOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-50"
              >
                <FileText className="h-4 w-4" />
                <span>Preview Manuscript PDF</span>
              </button>
              <a
                href={RESEARCH_SHOWCASE.pdfPath}
                download="GreenTrack_Journal_Final.pdf"
                id="research-download-pdf-btn"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Title & Meta */}
          <div className="mt-6">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              {RESEARCH_SHOWCASE.area}
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold leading-snug text-slate-900 sm:text-[1.7rem]">
              {RESEARCH_SHOWCASE.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-600">
              Author: <span className="text-slate-900">{RESEARCH_SHOWCASE.author}</span>
            </p>
          </div>

          {/* Two-Column Body: Abstract & Methodology + Visual Figures & Empirical Findings */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h4 className="font-display flex items-center gap-2 text-sm font-bold tracking-wide text-slate-900 uppercase">
                  <BookOpen className="h-4 w-4 text-sky-600" />
                  <span>Abstract</span>
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {RESEARCH_SHOWCASE.abstract}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold tracking-wide text-slate-900 uppercase">
                  Evaluation Methodology
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {RESEARCH_SHOWCASE.methodology.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Four Key Triangulated Findings */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                {RESEARCH_SHOWCASE.keyFindings.map((finding) => (
                  <div
                    key={finding.title}
                    className="rounded-2xl border border-sky-100 bg-white/90 p-4"
                  >
                    <p className="font-display text-sm font-bold text-slate-900">
                      {finding.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {finding.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Empirical Dimension Scores & Zoomable Manuscript Figures */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-sky-100 bg-white/90 p-5">
                <h4 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                  Dimension Means (5-Point Likert, N = 32)
                </h4>
                <div className="mt-4 space-y-3.5">
                  {RESEARCH_SHOWCASE.dimensions.map((dim) => (
                    <div key={dim.label} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-800">{dim.label}</p>
                        <p className="font-display text-sm font-bold text-sky-700">
                          M = {dim.mean.toFixed(2)}
                        </p>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        SD = {dim.sd.toFixed(2)} · Cronbach&apos;s α = {dim.alpha} — {dim.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zoomable Figures from Manuscript */}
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
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-sky-100 bg-white p-2.5 text-left transition-all hover:border-sky-300"
                >
                  <img
                    src={RESEARCH_SHOWCASE.architectureImage}
                    alt="GreenTrack four-tier architecture and relational data model"
                    loading="lazy"
                    className="h-40 w-full rounded-xl object-contain bg-white"
                  />
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-slate-700">
                      Fig. 1 · System Architecture &amp; Schema
                    </span>
                    <Expand className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:scale-110" />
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
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-sky-100 bg-white p-2.5 text-left transition-all hover:border-sky-300"
                >
                  <img
                    src={RESEARCH_SHOWCASE.resultsChartImage}
                    alt="Mean ratings and standard deviations across all 19 Likert items for GreenTrack"
                    loading="lazy"
                    className="h-44 w-full rounded-xl object-contain bg-white"
                  />
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-slate-700">
                      Fig. 5 · Empirical Item Scores (N = 32)
                    </span>
                    <Expand className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:scale-110" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Keywords & Conference Transparency Note */}
          <div className="mt-8 flex flex-col gap-4 border-t border-sky-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {RESEARCH_SHOWCASE.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-sky-100 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-500">
              {RESEARCH_SHOWCASE.conferenceNote}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Inline PDF Preview Modal */}
      <AnimatePresence>
        {pdfPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setPdfPreviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="GreenTrack Research Manuscript PDF Preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    GreenTrack Research Manuscript (PDF)
                  </h3>
                  <p className="text-xs text-slate-500">{RESEARCH_SHOWCASE.manuscriptStatus}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={RESEARCH_SHOWCASE.pdfPath}
                    download="GreenTrack_Journal_Final.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPdfPreviewOpen(false)}
                    aria-label="Close PDF preview"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <iframe
                src={RESEARCH_SHOWCASE.pdfPath}
                title="GreenTrack Research Manuscript PDF"
                className="h-full w-full flex-1 bg-slate-100"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
