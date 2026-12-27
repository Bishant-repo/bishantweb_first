import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ResearchSection } from './components/ResearchSection';
import { CertificationsSection } from './components/CertificationsSection';
import { BlogSection } from './components/BlogSection';
import { CollaborateSection } from './components/CollaborateSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal, type LightboxPayload } from './components/LightboxModal';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { SITE_CONFIG } from './data/portfolioData';
import { handleCvDownload } from './utils/cvDownload';

function HomePage({
  onDownloadCv,
  onOpenLightbox,
  contactSubject,
  onSelectTopic,
}: {
  onDownloadCv: () => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
  contactSubject: string;
  onSelectTopic: (subject: string) => void;
}) {
  return (
    <main>
      <HeroSection onDownloadCv={onDownloadCv} />
      <AboutSection />
      <ExperienceSection onOpenLightbox={onOpenLightbox} />
      <ProjectsSection />
      <ExpertiseSection />
      <AchievementsSection onOpenLightbox={onOpenLightbox} />
      <ResearchSection onOpenLightbox={onOpenLightbox} />
      <CertificationsSection onOpenLightbox={onOpenLightbox} />
      <BlogSection />
      <CollaborateSection onSelectTopic={onSelectTopic} />
      <ContactSection preselectedSubject={contactSubject} />
    </main>
  );
}

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [contactSubject, setContactSubject] = useState('');
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);

  const onDownloadCv = async () => {
    const { available } = await handleCvDownload();
    if (!available) {
      setCvNoticeOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen overflow-x-clip bg-[#F8FBFF] text-slate-900">
          <Navbar onDownloadCv={onDownloadCv} />

          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onDownloadCv={onDownloadCv}
                  onOpenLightbox={setLightbox}
                  contactSubject={contactSubject}
                  onSelectTopic={setContactSubject}
                />
              }
            />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route
              path="*"
              element={
                <HomePage
                  onDownloadCv={onDownloadCv}
                  onOpenLightbox={setLightbox}
                  contactSubject={contactSubject}
                  onSelectTopic={setContactSubject}
                />
              }
            />
          </Routes>

          <Footer onDownloadCv={onDownloadCv} />

          {/* Shared Full-Screen Certificate / Achievement Lightbox */}
          <LightboxModal payload={lightbox} onClose={() => setLightbox(null)} />

          {/* Graceful CV Unavailable Notice (only shown if Bishant-Prasad-Bidari-CV.pdf is not placed yet) */}
          <AnimatePresence>
            {cvNoticeOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
                onClick={() => setCvNoticeOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="CV Download Notice"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  className="w-full max-w-md rounded-3xl border border-sky-100 bg-white p-6 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                      <FileText className="h-5 w-5" />
                    </span>
                    <button
                      type="button"
                      onClick={() => setCvNoticeOpen(false)}
                      aria-label="Close CV notice"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-slate-900">
                    CV File Ready for Final Upload
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    The downloadable CV slot is configured at{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
                      /assets/documents/Bishant-Prasad-Bidari-CV.pdf
                    </code>
                    . Once the PDF is uploaded, this button downloads it immediately.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('CV Request — Bishant Prasad Bidari')}`}
                      className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Request CV via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setCvNoticeOpen(false)}
                      className="cursor-pointer rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
