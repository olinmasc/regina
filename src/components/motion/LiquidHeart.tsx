'use client';

import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LiquidHeartProps {
  liked: boolean;
  onToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  className?: string;
}

const DROPLETS = [
  { angle: -90, dist: 18 },
  { angle: -42, dist: 17 },
  { angle: 0, dist: 18 },
  { angle: 45, dist: 16 },
  { angle: 90, dist: 17 },
  { angle: 138, dist: 16 },
  { angle: 180, dist: 18 },
  { angle: -135, dist: 17 },
];

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

export function LiquidHeart({
  liked,
  onToggle,
  ariaLabel = 'Save item',
  size = 'md',
  className = '',
}: LiquidHeartProps) {
  const clipId = useId();
  const [burstKey, setBurstKey] = useState(0);

  const btnSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!liked) {
      setBurstKey((k) => k + 1);
    }
    onToggle(e);
  };

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={liked}
      onClick={handleClick}
      whileTap={{ scale: 0.85 }}
      className={`relative inline-flex items-center justify-center rounded-full border border-line bg-surface/95 shadow-sm backdrop-blur-sm transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${btnSize} ${className}`}
    >
      {/* Expanding ring ripple & radial droplets when liking */}
      <AnimatePresence>
        {burstKey > 0 && liked && (
          <React.Fragment key={burstKey}>
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.65, opacity: 0.8 }}
              animate={{ scale: 1.75, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-accent"
            />
            {DROPLETS.map((d, idx) => {
              const rad = (d.angle * Math.PI) / 180;
              return (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(rad) * d.dist,
                    y: Math.sin(rad) * d.dist,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`pointer-events-none absolute rounded-full ${
                    idx % 2 === 0 ? 'h-1.5 w-1.5 bg-accent' : 'h-1 w-1 bg-rose'
                  }`}
                />
              );
            })}
          </React.Fragment>
        )}
      </AnimatePresence>

      {/* Heart SVG with bottom-to-top liquid fill */}
      <motion.svg
        viewBox="0 0 24 24"
        className={iconSize}
        animate={
          liked
            ? { scale: [1, 0.72, 1.32, 0.94, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.45, ease: 'easeOut' }}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <motion.rect
              x="0"
              width="24"
              height="24"
              initial={false}
              animate={{ y: liked ? 0 : 24 }}
              transition={{
                duration: liked ? 0.38 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </clipPath>
        </defs>

        {/* Outline heart */}
        <path
          d={HEART_PATH}
          fill="none"
          stroke={liked ? '#793F49' : '#57534E'}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Liquid fill heart */}
        <path
          d={HEART_PATH}
          fill="#793F49"
          clipPath={`url(#${clipId})`}
        />
      </motion.svg>
    </motion.button>
  );
}
