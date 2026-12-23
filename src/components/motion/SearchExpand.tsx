'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface SearchExpandProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchExpand({
  value,
  onChange,
  placeholder = 'Search workshops & services...',
  className = '',
}: SearchExpandProps) {
  const [expanded, setExpanded] = useState(Boolean(value));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (expanded) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [expanded]);

  const handleClose = () => {
    onChange('');
    setExpanded(false);
  };

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className={`relative inline-flex h-10 max-w-full items-center overflow-hidden rounded-full border bg-surface transition-colors ${
        expanded
          ? 'w-[min(17rem,calc(100vw-2rem))] border-accent sm:w-72'
          : 'w-10 border-line hover:border-accent'
      } ${className}`}
    >
      <button
        type="button"
        aria-label={expanded ? 'Focus search' : 'Open search'}
        onClick={() => {
          if (!expanded) {
            setExpanded(true);
          } else {
            inputRef.current?.focus();
          }
        }}
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center text-ink hover:text-accent focus-visible:outline-none"
      >
        <Search className="h-4 w-4" />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="search-input-wrap"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -4 }}
            transition={{ duration: 0.2 }}
            className="flex min-w-0 flex-1 items-center pr-1.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') handleClose();
              }}
              onBlur={() => {
                if (!value.trim()) setExpanded(false);
              }}
              placeholder={placeholder}
              aria-label={placeholder}
              className="w-full bg-transparent pr-1 text-sm text-ink placeholder:text-muted/70 focus:outline-none"
            />
            <button
              type="button"
              aria-label="Clear and close search"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleClose}
              className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-muted hover:bg-cream hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
