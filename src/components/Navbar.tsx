import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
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
        scrolled ? 'glass-nav py-3 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)]' : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Bishant Prasad Bidari Home"
        >
          <span className="font-editorial flex h-9 w-9 items-center justify-center rounded-lg border border-[#D1B26F]/50 bg-[#2E2E32] text-base font-semibold tracking-wider text-[#D1B26F] transition-colors duration-300 group-hover:border-[#D1B26F]">
            BP
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F5F5F5] sm:text-[15px]">
              {SITE_CONFIG.fullName}
            </span>
            <span className="text-[11px] tracking-wide text-[#A8A8B0]">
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
                className={`cursor-pointer rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#D1B26F]'
                    : 'text-[#B5B5BD] hover:text-[#F5F5F5]'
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
            className="cursor-pointer rounded-full border border-[#D1B26F] bg-[#D1B26F] px-5 py-2 text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
          >
            Download CV
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          id="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#4A4A4F] bg-[#2E2E32] text-[#F5F5F5] lg:hidden"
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
            className="glass-panel mx-4 mt-3 rounded-xl p-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="w-full cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-[#F5F5F5] transition-colors hover:bg-[#2E2E32] hover:text-[#D1B26F]"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 border-t border-[#4A4A4F]/60 pt-3">
                <button
                  type="button"
                  id="mobile-download-cv-btn"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadCv();
                  }}
                  className="w-full cursor-pointer rounded-lg bg-[#D1B26F] px-4 py-3 text-center text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
                >
                  Download CV
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
