import { motion } from 'framer-motion';
import { ABOUT_CONTENT, SITE_CONFIG } from '../data/portfolioData';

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
              <div className="glass-panel relative overflow-hidden rounded-2xl p-3">
                <div className="overflow-hidden rounded-xl bg-[#151517]">
                  <img
                    src={SITE_CONFIG.portraits.about}
                    alt="Bishant Prasad Bidari — Secondary Professional Portrait"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-2 px-1.5 pb-1">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                      Bachelor of Information Management (BIM)
                    </p>
                    <p className="text-xs text-[#A8A8B0]">
                      Thames International College, TU · CGPA 3.60 · 5× Merit Award
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium tracking-wider text-[#D1B26F] uppercase">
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
            <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="gold-rule mt-4 w-16" />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#C4C4CA] sm:text-[16.5px]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Three Editorial Pillars (numbered, zero decorative icon boxes) */}
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="glass-panel-subtle rounded-xl p-5 transition-colors duration-300 hover:border-[#D1B26F]/55"
                >
                  <span className="font-editorial text-lg font-semibold text-[#D1B26F]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display mt-2 text-sm font-semibold text-[#F5F5F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A8A8B0]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                id="about-discover-journey-btn"
                onClick={scrollToExperience}
                className="cursor-pointer rounded-full border border-[#D1B26F] bg-[#D1B26F] px-6 py-3 text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
              >
                {ABOUT_CONTENT.cta.label} ↓
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
