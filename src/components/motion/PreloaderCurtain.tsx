'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function PreloaderCurtain() {
  const [phase, setPhase] = useState<'idle' | 'splitting' | 'done'>('idle');

  useEffect(() => {
    try {
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        sessionStorage.getItem('rp_preloader_seen') === '1'
      ) {
        setPhase('done');
        return;
      }
      sessionStorage.setItem('rp_preloader_seen', '1');
    } catch {
      // ignore storage errors in private mode
    }

    const splitTimer = window.setTimeout(() => setPhase('splitting'), 420);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1150);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex overflow-hidden"
    >
      {/* Left vertical curtain */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: phase === 'splitting' ? '-100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="h-[100dvh] w-1/2 border-r border-accent/40 bg-accentDark"
      />

      {/* Right vertical curtain */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: phase === 'splitting' ? '100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="h-[100dvh] w-1/2 border-l border-accent/40 bg-accentDark"
      />

      {/* Circular RP Monogram centerpiece */}
      <motion.div
        initial={{ opacity: 1, scale: 0.96 }}
        animate={{
          opacity: phase === 'splitting' ? 0 : 1,
          scale: phase === 'splitting' ? 0.9 : 1,
        }}
        transition={{ duration: 0.36, ease: 'easeOut' }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-blush/90 bg-blush p-1.5 shadow-2xl ring-4 ring-rose/30 sm:h-28 sm:w-28">
          <img
            src="/images/regina-logo.png"
            alt="Regina Pinto"
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="h-px w-7 bg-rose/80" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-blush">
            Regina Pinto
          </p>
          <span className="h-px w-7 bg-rose/80" />
        </div>
      </motion.div>
    </div>
  );
}
