import { motion } from 'framer-motion';
import { ArrowDown, Compass, Layers, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, SITE_CONFIG } from '../data/portfolioData';

const PILLAR_ICONS = [Layers, Compass, Sparkles];

export function AboutSection() {
  const scrollToExperience = () => {
    const el = document.getElementById('experience');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Secondary Portrait Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-sky-500/18 via-cyan-400/8 to-transparent blur-2xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-[32px] p-3">
                <div className="overflow-hidden rounded-[24px] bg-slate-900">
                  <img
                    src={SITE_CONFIG.portraits.about}
                    alt="Bishant Prasad Bidari — Secondary Professional Portrait"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-2 pb-1">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-50">
                      Bachelor of Information Management (BIM)
                    </p>
                    <p className="text-xs text-slate-400">
                      Thames International College, TU · CGPA 3.60 · 5× Merit Award
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-300">
                    Kathmandu
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.6rem]">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Three Personal Identity Pillars */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="glass-panel-subtle rounded-2xl p-4 transition-all duration-300 hover:border-sky-400/45 hover:bg-[#0D1A30]"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/12 text-sky-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display mt-3 text-sm font-bold text-slate-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <button
                type="button"
                id="about-discover-journey-btn"
                onClick={scrollToExperience}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition-all hover:bg-sky-300"
              >
                <span>{ABOUT_CONTENT.cta.label}</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
