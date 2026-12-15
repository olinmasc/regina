'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { LookbookItem } from '@/types';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

interface LookbookModalProps {
  item: LookbookItem | null;
  onClose: () => void;
}

export function LookbookModal({ item, onClose }: LookbookModalProps) {
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (item) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [item, stopScroll, startScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-wine/70 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-dusty bg-blush md:grid-cols-12 md:overflow-hidden"
          >
            <button
              type="button"
              aria-label="Close lookbook detail"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-dusty bg-blush/90 text-wine transition-colors hover:border-burgundy"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Editorial Photo */}
            <div className="bg-blushSoft md:col-span-6">
              <div className="aspect-[3/4] h-full w-full overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right Styling Notes & Shoppable Pieces */}
            <div className="flex flex-col justify-between p-6 md:col-span-6 md:max-h-[90vh] md:overflow-y-auto md:p-9">
              <div>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-burgundy">
                  <span>{item.category}</span>
                  <span>·</span>
                  <span className="text-rose">{item.season}</span>
                </div>

                <h3 className="mt-2 font-serif text-3xl font-light text-wine md:text-4xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-wine/80">
                  {item.summary}
                </p>

                <div className="mt-6 border-t border-dusty pt-5">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-burgundy">
                    <Sparkles className="h-3 w-3" />
                    Regina’s Styling Breakdown
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-wine/80">
                    {item.stylingBreakdown}
                  </p>
                  <p className="mt-3 text-xs italic text-rose">
                    {item.clientNote}
                  </p>
                </div>

                {/* Shoppable Affiliate Pieces */}
                {item.products && item.products.length > 0 && (
                  <div className="mt-7 border-t border-dusty pt-5">
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-wine">
                      Shop This Look
                    </p>
                    <div className="mt-4 space-y-3">
                      {item.products.map((prod) => (
                        <a
                          key={prod.id}
                          href={`/api/track-click/${prod.id}?source=lookbook&look=${encodeURIComponent(
                            item.title
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3.5 rounded-xl border border-dusty bg-blushSoft p-2.5 transition-colors hover:border-burgundy hover:bg-dusty/50"
                        >
                          <img
                            src={prod.imageUrl}
                            alt={prod.title}
                            className="h-16 w-14 flex-shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-rose">
                              {prod.brand}
                            </p>
                            <p className="truncate font-serif text-base text-wine">
                              {prod.title}
                            </p>
                            <p className="mt-0.5 text-xs font-medium text-burgundy">
                              {prod.priceDisplay}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-burgundy px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-blush transition-colors group-hover:bg-wine">
                            Shop
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
