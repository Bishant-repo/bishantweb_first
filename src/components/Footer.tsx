import { useLocation, useNavigate } from 'react-router-dom';
import { SITE_CONFIG } from '../data/portfolioData';

interface FooterProps {
  onDownloadCv: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Research', id: 'research' },
  { label: 'Blog', id: 'blog' },
  { label: 'Contact', id: 'contact' },
];

export function Footer({ onDownloadCv }: FooterProps) {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleJump = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#4A4A4F]/45 bg-[#151517]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-editorial flex h-9 w-9 items-center justify-center rounded-lg border border-[#D1B26F]/50 bg-[#2E2E32] text-base font-semibold tracking-wider text-[#D1B26F]">
                BP
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-[#F5F5F5]">
                {SITE_CONFIG.fullName}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A8A8B0]">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C4C4CA] transition-colors hover:text-[#D1B26F]"
              >
                LinkedIn ↗
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C4C4CA] transition-colors hover:text-[#D1B26F]"
              >
                GitHub ↗
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#C4C4CA] transition-colors hover:text-[#D1B26F]"
              >
                Email
              </a>
              <button
                type="button"
                id="footer-download-cv-btn"
                onClick={onDownloadCv}
                className="cursor-pointer rounded-full border border-[#D1B26F] bg-[#D1B26F] px-4 py-1.5 text-[11px] font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
              >
                Download CV
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-7 lg:flex lg:justify-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleJump(link.id)}
                  className="cursor-pointer text-sm font-medium text-[#A8A8B0] transition-colors hover:text-[#D1B26F]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#2E2E32] pt-6 text-xs text-[#7C7C85] sm:flex-row sm:items-center sm:justify-between">
          <p>{`© ${year} ${SITE_CONFIG.fullName}. All rights reserved.`}</p>
          <p>
            {SITE_CONFIG.location} ·{' '}
            <a
              href={SITE_CONFIG.websiteUrl}
              className="font-medium text-[#D1B26F] hover:underline"
            >
              bishantprasadbidari.com.np
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
