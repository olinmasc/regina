'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ToggleSquashProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  ariaLabel?: string;
  className?: string;
}

export function ToggleSquash({
  checked,
  onChange,
  label,
  ariaLabel,
  className = '',
}: ToggleSquashProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel || label || 'Toggle'}
        onClick={() => onChange(!checked)}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        className={`relative flex h-7 w-12 flex-shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
          checked ? 'bg-accent' : 'bg-line'
        }`}
      >
        <motion.span
          animate={{
            x: checked ? 20 : 0,
            scaleX: pressed ? 1.28 : 1,
            scaleY: pressed ? 0.84 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 520,
            damping: 24,
            mass: 0.7,
          }}
          style={{
            transformOrigin: checked ? 'right center' : 'left center',
          }}
          className="block h-6 w-6 rounded-full bg-surface shadow-sm"
        />
      </button>

      {label && (
        <span
          onClick={() => onChange(!checked)}
          className="cursor-pointer select-none text-sm text-ink"
        >
          {label}
        </span>
      )}
    </div>
  );
}
