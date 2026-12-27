import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { X } from 'lucide-react';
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
        <div className="min-h-screen overflow-x-clip bg-[#1C1C1E] text-[#F5F5F5]">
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

          <LightboxModal payload={lightbox} onClose={() => setLightbox(null)} />

          <AnimatePresence>
            {cvNoticeOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                onClick={() => setCvNoticeOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="CV Download Notice"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  className="w-full max-w-md rounded-2xl border border-[#4A4A4F] bg-[#1C1C1E] p-6 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D1B26F] uppercase">
                      CV Document
                    </span>
                    <button
                      type="button"
                      onClick={() => setCvNoticeOpen(false)}
                      aria-label="Close CV notice"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#4A4A4F] bg-[#2E2E32] text-[#F5F5F5] hover:border-[#D1B26F]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#F5F5F5]">
                    CV File Ready for Upload
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4C4CA]">
                    Place your CV PDF at{' '}
                    <code className="rounded bg-[#2E2E32] px-1.5 py-0.5 text-xs text-[#D1B26F]">
                      /assets/documents/Bishant-Prasad-Bidari-CV.pdf
                    </code>
                    . Once uploaded, this button downloads it immediately.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('CV Request — Bishant Prasad Bidari')}`}
                      className="rounded-full bg-[#D1B26F] px-4 py-2.5 text-xs font-semibold text-[#1C1C1E] hover:bg-[#DFC58A]"
                    >
                      Request CV via Email
                    </a>
                    <button
                      type="button"
                      onClick={() => setCvNoticeOpen(false)}
                      className="cursor-pointer rounded-full border border-[#4A4A4F] px-4 py-2.5 text-xs font-medium text-[#F5F5F5] hover:border-[#D1B26F]"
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
