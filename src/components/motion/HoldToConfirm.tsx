'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface HoldToConfirmProps {
  label: string;
  holdingLabel?: string;
  confirmedLabel?: string;
  onConfirm: () => void;
  durationMs?: number;
  variant?: 'solid' | 'outline';
  className?: string;
  disabled?: boolean;
}

export function HoldToConfirm({
  label,
  holdingLabel = 'Keep holding...',
  confirmedLabel = 'Confirmed',
  onConfirm,
  durationMs = 850,
  variant = 'solid',
  className = '',
  disabled = false,
}: HoldToConfirmProps) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const confirmedRef = useRef(false);
  const resetTimerRef = useRef<number | null>(null);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopRaf();
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [stopRaf]);

  const startHold = useCallback(() => {
    if (disabled || confirmedRef.current) return;
    stopRaf();
    setHolding(true);
    startRef.current = performance.now() - progress * durationMs;

    const tick = (now: number) => {
      const next = Math.min(1, (now - startRef.current) / durationMs);
      setProgress(next);

      if (next >= 1) {
        confirmedRef.current = true;
        setHolding(false);
        setConfirmed(true);
        stopRaf();
        onConfirm();
        resetTimerRef.current = window.setTimeout(() => {
          confirmedRef.current = false;
          setConfirmed(false);
          setProgress(0);
        }, 1600);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [disabled, durationMs, onConfirm, progress, stopRaf]);

  const cancelHold = useCallback(() => {
    if (confirmedRef.current) return;
    stopRaf();
    setHolding(false);
    setProgress(0);
  }, [stopRaf]);

  const baseStyles =
    variant === 'solid'
      ? 'bg-accentDark text-white border border-accentDark'
      : 'bg-surface text-ink border border-ink/20 hover:border-accent';

  const fillBg = variant === 'solid' ? 'bg-accent' : 'bg-accent/15';

  return (
    <motion.button
      type="button"
      disabled={disabled}
      animate={{
        scale: holding ? 0.97 : confirmed ? [1, 1.04, 1] : 1,
      }}
      transition={{ duration: confirmed ? 0.35 : 0.16, ease: 'easeOut' }}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        startHold();
      }}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          cancelHold();
        }
      }}
      aria-label={label}
      className={`relative inline-flex max-w-full select-none items-center justify-center overflow-hidden rounded-full px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 sm:px-6 ${baseStyles} ${className}`}
      style={{ touchAction: 'none' }}
    >
      {/* Liquid sweep progress layer */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 origin-left transition-opacity duration-150 ${fillBg}`}
        style={{
          width: '100%',
          transform: `scaleX(${progress})`,
          transition: holding ? 'none' : 'transform 220ms ease-out',
        }}
      />

      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {confirmed ? (
          <>
            <motion.span
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              className="inline-flex"
            >
              <Check className="h-4 w-4" />
            </motion.span>
            <span>{confirmedLabel}</span>
          </>
        ) : holding ? (
          <span>
            {holdingLabel} {Math.round(progress * 100)}%
          </span>
        ) : (
          <span>{label}</span>
        )}
      </span>
    </motion.button>
  );
}
