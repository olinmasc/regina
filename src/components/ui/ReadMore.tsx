'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ReadMoreProps {
  children: React.ReactNode;
  openLabel?: string;
  closeLabel?: string;
  forceOpen?: boolean;
}

export function ReadMore({
  children,
  openLabel = 'Read more',
  closeLabel = 'Show less',
  forceOpen,
}: ReadMoreProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof forceOpen === 'boolean' ? forceOpen : internalOpen;

  return (
    <div className="mt-2">
      {typeof forceOpen !== 'boolean' && (
        <button
          type="button"
          onClick={() => setInternalOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accentDark"
        >
          <span>{open ? closeLabel : openLabel}</span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="inline-flex"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>
      )}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="read-more-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-2 border-t border-line pt-3 text-sm leading-relaxed text-muted">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
