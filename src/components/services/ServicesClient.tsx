'use client';

import React from 'react';
import Link from 'next/link';
import { REAL_SERVICES } from '@/lib/services-data';
import { useSavedItems } from '@/lib/use-saved-items';
import {
  FadeUp,
  LiquidHeart,
  MagneticButton,
  StaggerContainer,
  StaggerItem,
  VelocityTilt,
} from '@/components/motion';
import { ReadMore } from '@/components/ui/ReadMore';

export function ServicesClient() {
  const { isSaved, toggleSaved } = useSavedItems();

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
      <FadeUp immediate>
        <h1 className="font-serif text-4xl font-medium text-ink sm:text-5xl">
          Services
        </h1>
        <p className="mt-3 text-base text-muted">
          Simple, practical styling support for individuals, teams, and
          students.
        </p>
      </FadeUp>

      <StaggerContainer
        immediate
        stagger={0.07}
        className="mt-8 grid gap-5 sm:grid-cols-2"
      >
        {REAL_SERVICES.map((service) => {
          const saveKey = `svc-${service.id}`;
          const liked = isSaved(saveKey);
          return (
            <StaggerItem key={service.id} className="h-full">
              <VelocityTilt maxTilt={6} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-serif text-2xl font-medium text-ink">
                        {service.title}
                      </h2>
                      <LiquidHeart
                        liked={liked}
                        size="sm"
                        onToggle={() => toggleSaved(saveKey)}
                        ariaLabel={
                          liked
                            ? `Remove ${service.title} from saved`
                            : `Save ${service.title}`
                        }
                      />
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-muted">
                      {service.summary}
                    </p>
                    <ReadMore>
                      <ul className="space-y-1.5">
                        {service.details.map((line) => (
                          <li key={line}>• {line}</li>
                        ))}
                      </ul>
                    </ReadMore>
                  </div>

                  <div className="mt-6">
                    <MagneticButton strength={0.22} innerStrength={0.1}>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accentDark"
                      >
                        Book a Consultation
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              </VelocityTilt>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
}
