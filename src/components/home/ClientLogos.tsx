'use client';

import React from 'react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/motion';

interface ClientLogoCard {
  id: string;
  name: string;
  imageSrc?: string;
  svgLockup?: React.ReactNode;
}

const CLIENT_LOGOS: ClientLogoCard[] = [
  {
    id: 'icici-bank',
    name: 'ICICI Bank',
    imageSrc: '/images/clients/icici.png',
  },
  {
    id: 'ventura-securities',
    name: 'Ventura Securities Ltd.',
    imageSrc: '/images/clients/ventura.png',
  },
  {
    id: 'karma-capital',
    name: 'Karma Capital',
    imageSrc: '/images/clients/karma-capital.png',
  },
  {
    id: 'ambit',
    name: 'Ambit — Acumen at work',
    imageSrc: '/images/clients/ambit.png',
  },
  {
    id: 'met-bhujbal',
    name: 'MET Bhujbal Knowledge City',
    imageSrc: '/images/clients/met.png',
  },
  {
    id: 'sfimar',
    name: 'St. Francis Institute of Management & Research (SFIMAR)',
    imageSrc: '/images/clients/sfimar.png',
  },
  {
    id: 'financial-doctor',
    name: 'Financial Doctor',
    svgLockup: (
      <svg
        viewBox="0 0 260 76"
        className="h-12 w-auto max-w-[90%] sm:h-14"
        role="img"
        aria-label="Financial Doctor"
      >
        <rect x="6" y="12" width="52" height="52" rx="12" fill="#1B5E4A" />
        <path
          d="M32 21 V55 M15 38 H49"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M17 40 H25 L29 30 L34 46 L38 36 H47"
          fill="none"
          stroke="#A7F3D0"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="74"
          y="36"
          fill="#1B5E4A"
          fontFamily="Georgia, serif"
          fontSize="22"
          fontWeight="700"
          letterSpacing="0.8"
        >
          FINANCIAL
        </text>
        <text
          x="74"
          y="58"
          fill="#1F2937"
          fontFamily="system-ui, sans-serif"
          fontSize="16"
          fontWeight="600"
          letterSpacing="3.8"
        >
          DOCTOR
        </text>
      </svg>
    ),
  },
  {
    id: 'wilson-college',
    name: 'Wilson College',
    svgLockup: (
      <svg
        viewBox="0 0 260 76"
        className="h-12 w-auto max-w-[90%] sm:h-14"
        role="img"
        aria-label="Wilson College"
      >
        <path
          d="M14 12 H54 V39 C54 53, 34 65, 34 65 C34 65, 14 53, 14 39 Z"
          fill="#1E3A5F"
          stroke="#C8A24A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M21 24 L26 44 L34 29 L42 44 L47 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="23"
          y1="50"
          x2="45"
          y2="50"
          stroke="#E0BE6B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="72"
          y="36"
          fill="#1E3A5F"
          fontFamily="Georgia, serif"
          fontSize="22"
          fontWeight="700"
          letterSpacing="1.2"
        >
          WILSON
        </text>
        <text
          x="72"
          y="57"
          fill="#57534E"
          fontFamily="system-ui, sans-serif"
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="2.8"
        >
          COLLEGE · 1832
        </text>
      </svg>
    ),
  },
];

interface ClientLogosProps {
  compact?: boolean;
}

export function ClientLogos({ compact = false }: ClientLogosProps) {
  return (
    <section
      aria-label="Esteemed clients"
      className={
        compact
          ? 'mt-12 border-t border-line pt-10'
          : 'border-b border-line bg-surface/60'
      }
    >
      <div
        className={
          compact
            ? 'w-full'
            : 'mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16'
        }
      >
        <FadeUp>
          <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Esteemed clients
          </h2>
          <p className="mt-2 text-sm italic text-muted sm:text-base">
            Engagements with students, working professionals and corporate
            audiences
          </p>
        </FadeUp>

        <StaggerContainer
          stagger={0.04}
          className="mt-8 flex flex-wrap justify-center gap-3.5 sm:gap-5"
        >
          {CLIENT_LOGOS.map((client) => (
            <StaggerItem
              key={client.id}
              className="w-[calc(50%-0.45rem)] md:w-[calc(33.333%-0.9rem)]"
            >
              <div
                aria-label={client.name}
                title={client.name}
                className="flex h-28 items-center justify-center rounded-2xl border border-line bg-white p-4 shadow-[0_1px_3px_rgba(31,31,31,0.04)] transition-all duration-200 hover:border-accent/45 hover:shadow-md sm:h-36 sm:p-6"
              >
                {client.imageSrc ? (
                  <img
                    src={client.imageSrc}
                    alt={client.name}
                    loading="lazy"
                    className="max-h-20 w-auto max-w-[90%] object-contain sm:max-h-24"
                  />
                ) : (
                  client.svgLockup
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
