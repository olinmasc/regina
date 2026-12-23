'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { REAL_WORKSHOPS, WorkshopCategory } from '@/lib/real-media';
import { useSavedItems } from '@/lib/use-saved-items';
import {
  FadeUp,
  LiquidHeart,
  MagneticButton,
  ProgressiveImage,
  SearchExpand,
  SkeletonHandoff,
  TabPillGlide,
  VelocityTilt,
} from '@/components/motion';
import { ReadMore } from '@/components/ui/ReadMore';
import { ClientLogos } from '@/components/home/ClientLogos';

type CategoryFilter = 'All' | WorkshopCategory;

export function WorkshopsClient() {
  const { isSaved, toggleSaved } = useSavedItems();
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REAL_WORKSHOPS.filter((ws) => {
      if (category !== 'All' && ws.category !== category) return false;
      if (q) {
        const hay =
          `${ws.title} ${ws.summary} ${ws.details} ${ws.category || ''} ${(ws.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  const handleCategoryChange = (next: CategoryFilter) => {
    if (next === category) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setLoading(true);
    setCategory(next);
    timerRef.current = window.setTimeout(() => setLoading(false), 200);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <FadeUp immediate>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-4xl font-medium text-ink sm:text-5xl">
              Workshops
            </h1>
            <p className="mt-2 text-base text-muted">
              Past group sessions led by Regina Pinto.
            </p>
          </div>

          <MagneticButton strength={0.24} innerStrength={0.12}>
            <Link
              href="/contact?service=Corporate%20%26%20College%20Workshops"
              className="inline-flex self-start rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accentDark sm:self-auto"
            >
              Book a Workshop
            </Link>
          </MagneticButton>
        </div>
      </FadeUp>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TabPillGlide<CategoryFilter>
          layoutId="workshop-category-tabs"
          ariaLabel="Filter workshops"
          value={category}
          onChange={handleCategoryChange}
          options={[
            { id: 'All', label: 'All', count: REAL_WORKSHOPS.length },
            {
              id: 'Keynotes & Talks',
              label: 'Keynotes & Talks',
              count: REAL_WORKSHOPS.filter(
                (w) => w.category === 'Keynotes & Talks'
              ).length,
            },
            {
              id: 'Team Workshops',
              label: 'Team Workshops',
              count: REAL_WORKSHOPS.filter(
                (w) => w.category === 'Team Workshops'
              ).length,
            },
            {
              id: 'Community',
              label: 'Community',
              count: REAL_WORKSHOPS.filter((w) => w.category === 'Community')
                .length,
            },
          ]}
        />

        <SearchExpand
          value={query}
          onChange={setQuery}
          placeholder="Search workshops..."
        />
      </div>

      <SkeletonHandoff
        loading={loading}
        className="mt-8"
        skeleton={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-line bg-surface p-4"
              >
                <div className="editorial-shimmer aspect-[4/3] w-full rounded-xl" />
                <div className="editorial-shimmer mt-4 h-5 w-3/4 rounded" />
                <div className="editorial-shimmer mt-2 h-4 w-full rounded" />
              </div>
            ))}
          </div>
        }
      >
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface p-10 text-center text-muted">
            No workshops match that search.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ws) => {
              const saveKey = `ws-${ws.id}`;
              const liked = isSaved(saveKey);
              return (
                <VelocityTilt key={ws.id} maxTilt={6} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/60">
                    <div className="relative">
                      <ProgressiveImage
                        src={ws.src}
                        alt={ws.alt}
                        loading="lazy"
                        wrapperClassName="aspect-[4/3] w-full"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute right-3 top-3 z-10">
                        <LiquidHeart
                          liked={liked}
                          onToggle={() => toggleSaved(saveKey)}
                          ariaLabel={
                            liked
                              ? `Remove ${ws.title} from saved`
                              : `Save ${ws.title}`
                          }
                        />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      {ws.category && (
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                          {ws.category}
                        </span>
                      )}
                      <h2 className="mt-1 font-serif text-xl font-medium text-ink">
                        {ws.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {ws.summary}
                      </p>
                      <ReadMore>
                        <p>{ws.details}</p>
                      </ReadMore>
                    </div>
                  </article>
                </VelocityTilt>
              );
            })}
          </div>
        )}
      </SkeletonHandoff>

      <ClientLogos compact />
    </section>
  );
}
