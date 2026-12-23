'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export interface OriginMenuItem {
  label: string;
  description?: string;
  href?: string;
  onClick?: () => void;
}

interface OriginAwareMenuProps {
  triggerLabel: string;
  items: OriginMenuItem[];
  origin?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  className?: string;
}

const ORIGIN_MAP = {
  'top-right': { transformOrigin: 'top right', pos: 'right-0 top-full mt-2' },
  'top-left': { transformOrigin: 'top left', pos: 'left-0 top-full mt-2' },
  'bottom-right': {
    transformOrigin: 'bottom right',
    pos: 'right-0 bottom-full mb-2',
  },
  'bottom-left': {
    transformOrigin: 'bottom left',
    pos: 'left-0 bottom-full mb-2',
  },
};

export function OriginAwareMenu({
  triggerLabel,
  items,
  origin = 'top-right',
  className = '',
}: OriginAwareMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const { transformOrigin, pos } = ORIGIN_MAP[origin];

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span>{triggerLabel}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22 }}
          className="inline-flex"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, scale: 0.86, y: origin.startsWith('top') ? -6 : 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: origin.startsWith('top') ? -4 : 4 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            style={{ transformOrigin }}
            className={`absolute z-50 w-[min(16rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-2 shadow-xl shadow-ink/10 ${pos}`}
          >
            {items.map((item, idx) => {
              const content = (
                <div className="rounded-xl px-3.5 py-2.5 transition-colors hover:bg-cream">
                  <p className="text-sm font-medium text-ink">{item.label}</p>
                  {item.description && (
                    <p className="mt-0.5 text-xs text-muted">
                      {item.description}
                    </p>
                  )}
                </div>
              );

              return (
                <motion.div
                  key={item.label}
                  role="menuitem"
                  initial={{ opacity: 0, x: origin.endsWith('right') ? 6 : -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.22 }}
                >
                  {item.href ? (
                    <Link href={item.href} onClick={() => setOpen(false)}>
                      {content}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="w-full text-left"
                      onClick={() => {
                        item.onClick?.();
                        setOpen(false);
                      }}
                    >
                      {content}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
