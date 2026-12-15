'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function PreloaderCurtain() {
  const [phase, setPhase] = useState<'idle' | 'splitting' | 'done'>('idle');

  useEffect(() => {
    try {
      if (sessionStorage.getItem('rp_preloader_seen') === '1') {
        setPhase('done');
        return;
      }
      sessionStorage.setItem('rp_preloader_seen', '1');
    } catch {
      // ignore storage failure in private modes
    }

    const splitTimer = window.setTimeout(() => setPhase('splitting'), 700);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1500);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] flex overflow-hidden"
      >
        {/* Left vertical curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'splitting' ? '-100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="h-full w-1/2 border-r border-burgundy/40 bg-wine"
        />

        {/* Right vertical curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'splitting' ? '100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="h-full w-1/2 border-l border-burgundy/40 bg-wine"
        />

        {/* Circular RP Monogram centerpiece */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: phase === 'splitting' ? 0 : 1,
            scale: phase === 'splitting' ? 0.92 : 1,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="absolute inset-0 flex flex-col items-center justify-center text-blush"
        >
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-dusty bg-blush p-1.5 shadow-2xl ring-4 ring-burgundy/35 md:h-32 md:w-32">
            <img
              src="/images/regina-logo.png"
              alt="Regina Pinto Monogram"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-8 bg-rose" />
            <p className="text-[10px] uppercase tracking-[0.34em] text-dusty">
              Regina Pinto · Image &amp; Style
            </p>
            <span className="h-px w-8 bg-rose" />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
