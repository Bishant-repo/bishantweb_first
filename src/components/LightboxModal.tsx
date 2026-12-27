import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  description?: string;
  images: { src: string; caption?: string }[];
  externalUrl?: string;
  externalLabel?: string;
}

interface LightboxModalProps {
  payload: LightboxPayload | null;
  onClose: () => void;
}

export function LightboxModal({ payload, onClose }: LightboxModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [payload]);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [payload, onClose]);

  const currentImage = payload?.images[activeIndex];

  return (
    <AnimatePresence>
      {payload && currentImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={payload.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/60 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">{payload.title}</h3>
                {payload.subtitle && (
                  <p className="mt-0.5 text-sm text-slate-500">{payload.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4 sm:p-6">
              <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-2 shadow-xs">
                <img
                  src={currentImage.src}
                  alt={currentImage.caption || payload.title}
                  className="max-h-[58vh] w-auto max-w-full rounded-xl object-contain"
                />
              </div>

              {currentImage.caption && (
                <p className="mt-3 text-center text-sm font-medium text-slate-600">
                  {currentImage.caption}
                </p>
              )}

              {payload.images.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  {payload.images.map((img, idx) => (
                    <button
                      key={img.src + idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                        idx === activeIndex
                          ? 'border-sky-500 ring-2 ring-sky-200'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption || `View ${idx + 1}`}
                        className="h-14 w-20 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {payload.description && (
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{payload.description}</p>
              )}
            </div>

            {/* Footer */}
            {payload.externalUrl && (
              <div className="flex items-center justify-end border-t border-slate-100 bg-white px-6 py-3.5">
                <a
                  href={payload.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
                >
                  <span>{payload.externalLabel || 'Verify Credential'}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
