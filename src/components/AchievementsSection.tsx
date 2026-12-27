import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Expand, Images } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import type { LightboxPayload } from './LightboxModal';

interface AchievementsSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const CATEGORIES = ['All', 'Innovation & Hackathons', 'Academic', 'Leadership', 'Athletics'] as const;

export function AchievementsSection({ onOpenLightbox }: AchievementsSectionProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const items =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-700 uppercase">
              ACHIEVEMENTS &amp; RECOGNITION
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Academic Distinction, Innovation Wins &amp; Campus Leadership.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Authentic certificates, trophies, medals, and event moments—click any item to inspect full-resolution evidence.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  filter === cat
                    ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/20'
                    : 'border border-sky-100 bg-white/90 text-slate-600 hover:border-sky-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Gallery Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const galleryCount = 1 + (item.secondaryImages?.length || 0);
            const openItem = () =>
              onOpenLightbox({
                title: item.title,
                subtitle: `${item.issuer} · ${item.date}`,
                description: item.summary,
                images: [
                  { src: item.image, caption: `${item.title} (${item.date})` },
                  ...(item.secondaryImages || []),
                ],
              });

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/80"
              >
                <button
                  type="button"
                  onClick={openItem}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-slate-100 text-left"
                  aria-label={`Preview ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-sky-800 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-slate-900/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {galleryCount > 1 ? (
                      <>
                        <Images className="h-3.5 w-3.5 text-sky-300" />
                        <span>{galleryCount} Photos</span>
                      </>
                    ) : (
                      <>
                        <Expand className="h-3.5 w-3.5 text-sky-300" />
                        <span>Preview</span>
                      </>
                    )}
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-sky-700">
                    <Award className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-display mt-2 text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{item.issuer}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
