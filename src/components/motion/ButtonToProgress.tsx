'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

export type ProgressButtonStatus = 'idle' | 'loading' | 'success' | 'error';

interface ButtonToProgressProps {
  status: ProgressButtonStatus;
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  progress?: number;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ButtonToProgress({
  status,
  idleLabel,
  loadingLabel = 'Working...',
  successLabel = 'Done',
  errorLabel = 'Try again',
  progress,
  type = 'button',
  disabled = false,
  onClick,
  className = '',
}: ButtonToProgressProps) {
  const isBusy = status === 'loading';
  const isSuccess = status === 'success';
  const isError = status === 'error';

  const bgClass = isSuccess
    ? 'bg-emerald-700 border-emerald-700 text-white'
    : isError
      ? 'bg-red-700 border-red-700 text-white'
      : isBusy
        ? 'bg-blush border-accent/40 text-accentDark'
        : 'bg-accent border-accent text-white hover:bg-accentDark';

  return (
    <motion.button
      layout
      type={type}
      disabled={disabled || isBusy}
      onClick={onClick}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      whileTap={!disabled && status === 'idle' ? { scale: 0.97 } : undefined}
      className={`relative inline-flex min-h-[46px] max-w-full min-w-[152px] items-center justify-center overflow-hidden rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 sm:min-w-[168px] sm:px-7 ${bgClass} ${className}`}
    >
      {/* Progress fill track while loading */}
      {isBusy && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 bg-accent/25"
          initial={{ width: '0%' }}
          animate={
            typeof progress === 'number'
              ? { width: `${Math.max(5, Math.min(100, progress))}%` }
              : { width: ['8%', '72%', '92%'] }
          }
          transition={
            typeof progress === 'number'
              ? { duration: 0.25, ease: 'easeOut' }
              : { duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
          }
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {isSuccess ? (
          <>
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <motion.path
                d="M5 13l4 4L19 7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.36, ease: 'easeOut' }}
              />
            </svg>
            <span>{successLabel}</span>
          </>
        ) : isError ? (
          <>
            <AlertCircle className="h-4 w-4" />
            <span>{errorLabel}</span>
          </>
        ) : isBusy ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
            <span>
              {loadingLabel}
              {typeof progress === 'number' ? ` ${Math.round(progress)}%` : ''}
            </span>
          </>
        ) : (
          <span>{idleLabel}</span>
        )}
      </span>
    </motion.button>
  );
}
