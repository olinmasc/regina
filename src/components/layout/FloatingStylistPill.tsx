'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';

export function FloatingStylistPill() {
  const pathname = usePathname();

  if (pathname.startsWith('/stylist') || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-30 md:bottom-8 md:right-8"
    >
      <MagneticButton strength={0.22}>
        <Link
          href="/stylist"
          className="group flex items-center gap-2.5 rounded-full border border-dusty/50 bg-burgundy px-4 py-3 text-blush shadow-xl transition-all hover:bg-wine md:px-5 md:py-3.5"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blush/20 text-blush">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.16em]">
            Try Free AI Stylist
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-85 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </MagneticButton>
    </motion.div>
  );
}
