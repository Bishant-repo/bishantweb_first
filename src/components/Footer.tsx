import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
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
    <footer className="border-t border-sky-100 bg-white/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 text-sm font-bold text-white">
                BP
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                {SITE_CONFIG.fullName}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky-100 bg-sky-50/60 text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky-100 bg-sky-50/60 text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky-100 bg-sky-50/60 text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
              >
                <Mail className="h-4 w-4" />
              </a>
              <button
                type="button"
                id="footer-download-cv-btn"
                onClick={onDownloadCv}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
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
                  className="cursor-pointer text-sm font-medium text-slate-600 transition-colors hover:text-sky-700"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{`© ${year} ${SITE_CONFIG.fullName}. All rights reserved.`}</p>
          <p>
            {SITE_CONFIG.location} ·{' '}
            <a
              href={SITE_CONFIG.websiteUrl}
              className="font-medium text-sky-700 hover:underline"
            >
              bishantprasadbidari.com.np
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
