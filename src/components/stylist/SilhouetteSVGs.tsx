import React from 'react';
import { BodyType } from '@/types';

interface SilhouetteSVGProps {
  type: BodyType;
  active?: boolean;
  className?: string;
}

export function SilhouetteSVG({
  type,
  active = false,
  className = 'h-24 w-16',
}: SilhouetteSVGProps) {
  const stroke = active ? '#38272B' : '#793F49';
  const accent = active ? '#793F49' : '#BD8F87';

  return (
    <svg
      viewBox="0 0 80 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Minimalist editorial vertical plumb line */}
      <line
        x1="40"
        y1="8"
        x2="40"
        y2="120"
        stroke={accent}
        strokeWidth="0.9"
        strokeDasharray="2 3"
        opacity="0.75"
      />
      {/* Delicate neck & head suggestion */}
      <circle cx="40" cy="14" r="5" stroke={stroke} strokeWidth="1.25" />

      {type === 'hourglass' && (
        <>
          <path
            d="M21 30 C21 25, 32 24, 40 24 C48 24, 59 25, 59 30 L52 58 L59 86 C59 94, 48 112, 40 114 C32 112, 21 94, 21 86 L28 58 Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <line x1="28" y1="58" x2="52" y2="58" stroke={accent} strokeWidth="1.15" />
        </>
      )}

      {type === 'pear' && (
        <>
          <path
            d="M27 30 C27 25, 34 24, 40 24 C46 24, 53 25, 53 30 L49 58 L62 88 C62 98, 50 112, 40 114 C30 112, 18 98, 18 88 L31 58 Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <line x1="31" y1="58" x2="49" y2="58" stroke={accent} strokeWidth="1.15" />
        </>
      )}

      {type === 'inverted_triangle' && (
        <>
          <path
            d="M16 30 C16 25, 30 24, 40 24 C50 24, 64 25, 64 30 L50 62 L52 88 C52 98, 46 112, 40 114 C34 112, 28 98, 28 88 L30 62 Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <line x1="19" y1="31" x2="61" y2="31" stroke={accent} strokeWidth="1.15" />
        </>
      )}

      {type === 'rectangle' && (
        <>
          <path
            d="M24 29 C24 25, 33 24, 40 24 C47 24, 56 25, 56 29 L54 60 L55 90 C55 100, 47 112, 40 114 C33 112, 25 100, 25 90 L26 60 Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <line x1="26" y1="60" x2="54" y2="60" stroke={accent} strokeWidth="1.15" />
        </>
      )}

      {type === 'apple' && (
        <>
          <path
            d="M24 30 C24 25, 33 24, 40 24 C47 24, 56 25, 56 30 C62 46, 63 66, 56 82 C52 94, 46 112, 40 114 C34 112, 28 94, 24 82 C17 66, 18 46, 24 30 Z"
            stroke={stroke}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <ellipse
            cx="40"
            cy="58"
            rx="16"
            ry="18"
            stroke={accent}
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </>
      )}
    </svg>
  );
}
