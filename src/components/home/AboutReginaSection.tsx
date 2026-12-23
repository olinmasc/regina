'use client';

import React from 'react';
import { Award, Laptop, MapPin } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/motion';

const IMPACT_STATS = [
  { value: '12+', label: 'years in BFSI' },
  { value: '4,000+', label: 'students trained' },
  { value: '1,000+', label: 'professionals trained' },
];

const CREDENTIALS = [
  { role: 'Image Consultant', issuer: 'ICBI' },
  { role: 'Soft Skills Trainer', issuer: 'Indian Leadership Academy' },
  { role: 'Corporate Trainer', issuer: 'Indian Leadership Academy' },
  { role: 'Master Trainer', issuer: 'Indian Leadership Academy' },
  { role: 'Train the Trainer', issuer: 'Indian Leadership Academy' },
];

export function AboutReginaSection() {
  return (
    <section
      aria-label="About Regina Pinto"
      className="border-b border-line bg-cream"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        {/* Top 2-column About + Impact Stats */}
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
          <FadeUp className="md:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              About Regina Pinto
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
              Practical image consulting &amp; training built for real life
            </h2>

            <div className="mt-4 space-y-3.5 text-base leading-relaxed text-muted">
              <p>
                Regina Pinto is a Corporate Trainer, Image Consultant and Soft
                Skills Trainer with 12+ years of experience in the BFSI industry
                and a strong passion for people development.
              </p>
              <p>
                As founder of Regina Pinto Image &amp; Presence Consultancy, she
                partners with organisations and educational institutions to
                strengthen professional presence, communication, confidence and
                workplace effectiveness. Her sessions are practical, engaging
                and tailored to the audience, role and learning objectives.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>Mumbai, Maharashtra</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
                <Laptop className="h-3.5 w-3.5 text-accent" />
                <span>Online &amp; in-person training</span>
              </span>
            </div>
          </FadeUp>

          <StaggerContainer
            stagger={0.07}
            className="grid gap-3.5 sm:grid-cols-3 md:col-span-5 md:grid-cols-1"
          >
            {IMPACT_STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 shadow-[0_1px_3px_rgba(31,31,31,0.03)] sm:flex-col sm:items-start sm:gap-1 md:flex-row md:items-center md:justify-start md:gap-5 md:px-6 md:py-5">
                  <p className="font-serif text-3xl font-semibold text-accent sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-ink sm:text-base">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Training Credentials Row */}
        <div className="mt-12 border-t border-line pt-10">
          <FadeUp>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                  Certified Expertise
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  Training credentials
                </h3>
              </div>
            </div>
          </FadeUp>

          <StaggerContainer
            stagger={0.05}
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {CREDENTIALS.map((cred) => (
              <StaggerItem key={cred.role}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-line bg-blush/35 px-4 py-5 text-center transition-colors hover:border-accent/45 hover:bg-surface">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                    <Award className="h-4 w-4" />
                  </div>
                  <p className="mt-3 font-serif text-lg font-medium leading-snug text-ink">
                    {cred.role}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted">
                    {cred.issuer}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
