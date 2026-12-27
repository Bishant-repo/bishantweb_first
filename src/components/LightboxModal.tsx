import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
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
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#4A4A4F] bg-[#1C1C1E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#2E2E32] px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">{payload.title}</h3>
                {payload.subtitle && (
                  <p className="mt-0.5 text-sm text-[#A8A8B0]">{payload.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#4A4A4F] bg-[#2E2E32] text-[#F5F5F5] transition-colors hover:border-[#D1B26F] hover:text-[#D1B26F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#151517] p-4 sm:p-6">
              <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#2E2E32] bg-[#242428] p-2">
                <img
                  src={currentImage.src}
                  alt={currentImage.caption || payload.title}
                  className="max-h-[58vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              {currentImage.caption && (
                <p className="mt-3 text-center text-sm font-medium text-[#D0D0D6]">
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
                      className={`cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                        idx === activeIndex
                          ? 'border-[#D1B26F]'
                          : 'border-[#4A4A4F] opacity-65 hover:opacity-100'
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
                <p className="mt-4 text-sm leading-relaxed text-[#B5B5BD]">{payload.description}</p>
              )}
            </div>

            {payload.externalUrl && (
              <div className="flex items-center justify-end border-t border-[#2E2E32] bg-[#1C1C1E] px-6 py-3.5">
                <a
                  href={payload.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#D1B26F] px-5 py-2 text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
                >
                  {payload.externalLabel || 'Verify Credential'} ↗
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
