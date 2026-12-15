'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function PhilosophySection() {
  return (
    <section className="border-b border-dusty bg-dusty/45 py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-rose" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-burgundy">
              Image Management Philosophy
            </span>
            <span className="h-px w-10 bg-rose" />
          </div>

          <blockquote className="mt-7 font-serif text-3xl font-light leading-snug text-wine sm:text-4xl md:text-[2.75rem]">
            “Decoding how clothing communicates{' '}
            <span className="italic text-burgundy">confidence</span>,{' '}
            <span className="italic">authority</span>, and authenticity—tailored
            to your unique body architecture.”
          </blockquote>

          <p className="mt-6 text-xs uppercase tracking-[0.26em] text-wine/70">
            Regina Pinto · Executive Presence &amp; Wardrobe Architecture
          </p>
        </motion.div>
      </div>
    </section>
  );
}
