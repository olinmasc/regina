import React from 'react';
import { BodyShape } from '@/types';

interface SilhouetteSVGProps {
  type: BodyShape;
  active?: boolean;
  className?: string;
}

export function SilhouetteSVG({
  type,
  active = false,
  className = 'h-20 w-14',
}: SilhouetteSVGProps) {
  const stroke = active ? '#793F49' : '#57534E';
  const accent = active ? '#793F49' : '#D6CFC4';

  return (
    <svg
      viewBox="0 0 80 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="14" r="5" stroke={stroke} strokeWidth="1.6" />

      {/* Women's body shapes */}
      {type === 'hourglass' && (
        <>
          <path
            d="M21 30 C21 25, 32 24, 40 24 C48 24, 59 25, 59 30 L52 58 L59 86 C59 94, 48 112, 40 114 C32 112, 21 94, 21 86 L28 58 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="28" y1="58" x2="52" y2="58" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'pear' && (
        <>
          <path
            d="M27 30 C27 25, 34 24, 40 24 C46 24, 53 25, 53 30 L49 58 L62 88 C62 98, 50 112, 40 114 C30 112, 18 98, 18 88 L31 58 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="31" y1="58" x2="49" y2="58" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'inverted_triangle' && (
        <>
          <path
            d="M16 30 C16 25, 30 24, 40 24 C50 24, 64 25, 64 30 L50 62 L52 88 C52 98, 46 112, 40 114 C34 112, 28 98, 28 88 L30 62 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="19" y1="31" x2="61" y2="31" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'rectangle' && (
        <>
          <path
            d="M24 29 C24 25, 33 24, 40 24 C47 24, 56 25, 56 29 L54 60 L55 90 C55 100, 47 112, 40 114 C33 112, 25 100, 25 90 L26 60 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="26" y1="60" x2="54" y2="60" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'apple' && (
        <>
          <path
            d="M24 30 C24 25, 33 24, 40 24 C47 24, 56 25, 56 30 C62 46, 63 66, 56 82 C52 94, 46 112, 40 114 C34 112, 28 94, 24 82 C17 66, 18 46, 24 30 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <ellipse
            cx="40"
            cy="58"
            rx="16"
            ry="18"
            stroke={accent}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        </>
      )}

      {/* Men's body shapes */}
      {type === 'trapezoid' && (
        <>
          <path
            d="M17 28 L63 28 L55 68 L52 114 L43 114 L40 80 L37 114 L28 114 L25 68 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="24" y1="62" x2="56" y2="62" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'male_inverted_triangle' && (
        <>
          <path
            d="M12 28 L68 28 L52 68 L49 114 L42 114 L40 82 L38 114 L31 114 L28 68 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="15" y1="33" x2="65" y2="33" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'male_rectangle' && (
        <>
          <path
            d="M23 28 L57 28 L56 68 L54 114 L44 114 L40 82 L36 114 L26 114 L24 68 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="24" y1="62" x2="56" y2="62" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'male_triangle' && (
        <>
          <path
            d="M25 28 L55 28 L62 70 L56 114 L45 114 L40 84 L35 114 L24 114 L18 70 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="20" y1="68" x2="60" y2="68" stroke={accent} strokeWidth="1.3" />
        </>
      )}

      {type === 'oval' && (
        <>
          <path
            d="M24 28 C34 25, 46 25, 56 28 C66 44, 66 68, 56 82 L52 114 L43 114 L40 86 L37 114 L28 114 L24 82 C14 68, 14 44, 24 28 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <ellipse
            cx="40"
            cy="56"
            rx="16"
            ry="18"
            stroke={accent}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        </>
      )}
    </svg>
  );
}
