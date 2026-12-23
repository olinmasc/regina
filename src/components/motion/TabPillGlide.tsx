'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface TabPillOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  disabled?: boolean;
}

interface TabPillGlideProps<T extends string = string> {
  options: TabPillOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId?: string;
  size?: 'sm' | 'md';
  ariaLabel?: string;
  className?: string;
}

export function TabPillGlide<T extends string = string>({
  options,
  value,
  onChange,
  layoutId = 'tab-pill-glide',
  size = 'md',
  ariaLabel = 'Tabs',
  className = '',
}: TabPillGlideProps<T>) {
  const paddingClass =
    size === 'sm' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm';

  return (
    <div className={`max-w-full overflow-x-auto no-scrollbar ${className}`}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex flex-nowrap items-center gap-1 rounded-full border border-line bg-surface p-1"
      >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={opt.disabled}
            onClick={() => onChange(opt.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-45 ${paddingClass} ${
              active ? 'text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 32,
                }}
                className="absolute inset-0 rounded-full bg-accent shadow-sm"
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={`relative z-10 inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-cream text-muted'
                }`}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
      </div>
    </div>
  );
}
