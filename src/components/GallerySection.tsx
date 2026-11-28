import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS, GalleryPhoto } from '../utils/schoolData';

export const GallerySection: React.FC = () => {
  const [category, setCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos = useMemo(
    () =>
      category === 'All'
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((photo) => photo.category === category),
    [category]
  );

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + delta + photos.length) % photos.length;
      });
    },
    [photos.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, close, step]);

  const activePhoto: GalleryPhoto | null =
    activeIndex === null ? null : photos[activeIndex] ?? null;

  return (
    <section id="gallery" className="w-full py-16 lg:py-24 border-b border-[#13273F]/15">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#13273F]/15">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#13273F]/65 mb-2">
              Campus Life · Photos, Events &amp; Exhibitions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#13273F] tracking-tight">
              School Gallery
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setActiveIndex(null);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#13273F] text-white border-neutral-900 shadow-sm'
                      : 'glass-pill-light text-[#13273F]/85 hover:text-[#13273F] hover:border-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 pt-8">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-xl bg-[#13273F]/10 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#13273F] ${
                photo.featured ? 'col-span-2 md:col-span-3 lg:col-span-2' : ''
              }`}
              aria-label={`Open photo: ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  photo.featured ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13273F]/85 via-[#13273F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#E9D4C3]/80">
                  {photo.category}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white leading-snug mt-0.5">
                  {photo.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <p className="text-xs text-[#13273F]/60 mt-6">
          Showing {photos.length} of {GALLERY_PHOTOS.length} photographs · Source: nightingale.edu.np gallery
        </p>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#13273F]/92 backdrop-blur-sm p-4 sm:p-8"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure
            className="max-w-5xl w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
            />
            <figcaption className="mt-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E9D4C3]/70">
                {activePhoto.category}
              </p>
              <p className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                {activePhoto.title}
              </p>
              <p className="text-sm text-[#E9D4C3]/80 mt-1 max-w-2xl mx-auto">
                {activePhoto.caption}
              </p>
              <p className="text-xs text-[#E9D4C3]/55 mt-2 font-mono-tabular">
                {(activeIndex ?? 0) + 1} / {photos.length}
              </p>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
