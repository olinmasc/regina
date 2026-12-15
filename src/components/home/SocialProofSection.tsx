'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PRESS_LOGOS = [
  'VOGUE INDIA',
  "HARPER'S BAZAAR",
  'ELLE',
  'GRAZIA',
  'VERVE',
];

const TESTIMONIALS = [
  {
    quote:
      '“Regina dismantled fifteen years of impulse shopping in one afternoon and rebuilt a twelve-piece capsule that I still wear to every board meeting and gallery dinner.”',
    client: 'Kavya Malhotra',
    role: 'Art Patron & Venture Partner · Mumbai',
    transformation: 'Closet Detox + Power Tailoring Capsule',
  },
  {
    quote:
      '“A transformative session on professional presence and making an unforgettable first impression.”',
    client: 'Corporate Workshop Attendee',
    role: 'Executive Presence Series · Mumbai',
    transformation: 'Corporate Leadership Keynote',
  },
  {
    quote:
      '“Her virtual atelier and AI proportion rules changed how I buy tailoring forever. Knowing my exact shoulder-to-hem balance saved me thousands in unused clothes.”',
    client: 'Natasha Deshmukh',
    role: 'Creative Director · London',
    transformation: 'Virtual Styling & Silhouette Blueprint',
  },
];

export function SocialProofSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TESTIMONIALS[activeIdx];

  return (
    <section className="border-t border-dusty bg-blushSoft py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="border-b border-dusty pb-12">
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-rose">
            As Featured &amp; Credited In
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:justify-between">
            {PRESS_LOGOS.map((logo) => (
              <span
                key={logo}
                className="font-serif text-xl tracking-[0.22em] text-wine/70 md:text-2xl"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-burgundy">
              Client Transformations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-wine md:text-4xl">
              Words from the <span className="italic">Atelier</span>
            </h2>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-dusty bg-blush text-wine transition-colors hover:border-burgundy"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy text-blush transition-colors hover:bg-wine"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="ml-2 text-xs tracking-[0.2em] text-wine/70">
                0{activeIdx + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="relative min-h-[210px] rounded-2xl border border-dusty bg-blush p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-serif text-2xl font-light leading-snug text-wine md:text-3xl">
                    {current.quote}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-dusty pt-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-wine">
                        {current.client}
                      </p>
                      <p className="mt-0.5 text-xs text-wine/70">{current.role}</p>
                    </div>
                    <span className="rounded-full border border-dusty bg-blushSoft px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-burgundy">
                      {current.transformation}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
