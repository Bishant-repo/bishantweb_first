import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../data/portfolioData';

interface NavbarProps {
  onDownloadCv: () => void;
}

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Research', id: 'research' },
  { label: 'Blog', id: 'blog' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar({ onDownloadCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (location.pathname !== '/') return;

      const offset = window.scrollY + 160;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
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
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.85)]' : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="Bishant Prasad Bidari Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-600 text-sm font-bold text-slate-950 shadow-sm shadow-sky-500/30 transition-transform duration-300 group-hover:scale-105">
            BP
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-slate-50 sm:text-[15px]">
              {SITE_CONFIG.fullName}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-slate-400">
              Kathmandu, Nepal
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              (location.pathname === '/' && activeId === item.id) ||
              (location.pathname.startsWith('/blog') && item.id === 'blog');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/15 text-sky-300'
                    : 'text-slate-300 hover:bg-white/8 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Separate Prominent Download CV CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            id="nav-download-cv-btn"
            onClick={onDownloadCv}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-sky-300 hover:shadow-md hover:shadow-sky-400/25"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          id="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/85 text-slate-100 shadow-xs lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-4 mt-3 rounded-2xl p-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-sky-400/15 hover:text-sky-300"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 border-t border-slate-700/60 pt-3">
                <button
                  type="button"
                  id="mobile-download-cv-btn"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadCv();
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
