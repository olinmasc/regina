'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, MapPin, Users, X } from 'lucide-react';
import { WorkshopSession } from '@/types';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

interface SessionDrawerProps {
  session: WorkshopSession | null;
  onClose: () => void;
  onBookSimilar: (session: WorkshopSession) => void;
}

export function SessionDrawer({
  session,
  onClose,
  onBookSimilar,
}: SessionDrawerProps) {
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (session) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [session, stopScroll, startScroll]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {session && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-wine/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-dusty bg-blush p-6 md:p-9"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-dusty pb-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                    {session.category}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-light text-wine">
                    {session.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close session case study"
                  onClick={onClose}
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-dusty text-wine hover:border-burgundy"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-dusty bg-blushSoft">
                <img
                  src={session.imageUrl}
                  alt={session.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-4 border-b border-dusty pb-4 text-xs text-wine/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-burgundy" />
                  {session.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-burgundy" />
                  {session.audience}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-wine/85">
                {session.caseStudyDetails}
              </p>

              <div className="mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                  Session Modules &amp; Takeaways
                </p>
                <ul className="mt-3 space-y-2.5">
                  {session.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-wine"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-burgundy" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <blockquote className="mt-6 rounded-xl border-l-2 border-burgundy bg-blushSoft p-4 font-serif text-lg italic text-wine">
                {session.attendeeQuote}
              </blockquote>
            </div>

            <div className="mt-8 border-t border-dusty pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookSimilar(session);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-burgundy py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-blush transition-colors hover:bg-wine"
              >
                <span>Book Similar Session</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
