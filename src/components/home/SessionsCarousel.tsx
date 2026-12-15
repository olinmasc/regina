'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Layers,
  Quote,
  Video,
} from 'lucide-react';
import { SessionCategory, WorkshopSession } from '@/types';
import { WORKSHOP_SESSIONS } from '@/lib/sessions-data';
import { SessionDrawer } from './SessionDrawer';

const SESSION_FILTERS: Array<'All Sessions' | SessionCategory> = [
  'All Sessions',
  'Corporate Keynotes',
  'Personal Image',
  'Community Impact',
];

interface SessionsCarouselProps {
  onBookSession: (serviceTitle: string, prefillNote?: string) => void;
}

export function SessionsCarousel({ onBookSession }: SessionsCarouselProps) {
  const [activeFilter, setActiveFilter] = useState<
    'All Sessions' | SessionCategory
  >('All Sessions');
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerSession, setDrawerSession] = useState<WorkshopSession | null>(
    null
  );

  const trackRef = useRef<HTMLDivElement>(null);

  const filteredSessions = useMemo(() => {
    if (activeFilter === 'All Sessions') return WORKSHOP_SESSIONS;
    return WORKSHOP_SESSIONS.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeFilter]);

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(filteredSessions.length - 1, idx));
    setActiveIndex(clamped);
    if (!trackRef.current) return;
    const child = trackRef.current.children[clamped] as HTMLElement | undefined;
    if (child) {
      trackRef.current.scrollTo({
        left: child.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    if (!trackRef.current) return;
    const scrollLeft = trackRef.current.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(trackRef.current.children).forEach((el, idx) => {
      const diff = Math.abs((el as HTMLElement).offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  const handleBookSimilar = (session: WorkshopSession) => {
    const mappedService =
      session.category === 'Corporate Keynotes'
        ? 'Corporate Executive Presence & First Impressions Workshop'
        : '1-on-1 Personal Styling & Silhouette Makeover';
    onBookSession(
      mappedService,
      `Interested in booking a session similar to "${session.title}" (${session.audience}).`
    );
  };

  const progressPercent =
    filteredSessions.length > 0
      ? ((activeIndex + 1) / filteredSessions.length) * 100
      : 100;

  return (
    <section
      id="sessions"
      className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24"
    >
      {/* Header & Circular Reference Arrows */}
      <div className="flex flex-col justify-between gap-6 border-b border-dusty pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
            Live Workshops &amp; Keynotes
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light text-wine md:text-5xl">
            Real <span className="italic">Transformations</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="no-scrollbar flex items-center gap-5 overflow-x-auto pb-1">
            {SESSION_FILTERS.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`relative whitespace-nowrap pb-2 text-xs tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'font-medium text-wine'
                      : 'text-wine/65 hover:text-burgundy'
                  }`}
                >
                  {cat}
                  {isActive && (
                    <motion.span
                      layoutId="session-filter-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous session"
              disabled={activeIndex === 0}
              onClick={() => scrollToSlide(activeIndex - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-rose/50 bg-blush text-wine transition-colors hover:border-burgundy disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next session"
              disabled={activeIndex >= filteredSessions.length - 1}
              onClick={() => scrollToSlide(activeIndex + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy text-blush shadow-sm transition-colors hover:bg-wine disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="mt-6 flex items-center gap-4">
        <span className="font-serif text-lg text-wine">
          0{activeIndex + 1}{' '}
          <span className="text-rose">/ 0{filteredSessions.length}</span>
        </span>
        <div className="h-0.5 w-32 overflow-hidden rounded-full bg-dusty sm:w-48">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full bg-burgundy"
          />
        </div>
      </div>

      {/* Horizontal Inertia-Snap Filmstrip Track */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth"
      >
        {filteredSessions.map((session, idx) => {
          const isFocused = activeIndex === idx;
          return (
            <motion.article
              key={session.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              animate={{
                scale: isFocused ? 1 : 0.975,
                opacity: isFocused ? 1 : 0.9,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group flex w-[86%] flex-shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-dusty bg-white/75 shadow-sm transition-colors hover:border-rose sm:w-[70%] lg:w-[48%]"
            >
              <div>
                <div
                  onClick={() => setDrawerSession(session)}
                  className="relative aspect-[16/10] cursor-pointer overflow-hidden border-b border-dusty bg-blushSoft"
                >
                  <motion.img
                    src={session.imageUrl}
                    alt={session.title}
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine/45 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-blush/40 bg-wine/85 px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-blush backdrop-blur-sm">
                    {session.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-rose">
                    <span>{session.location}</span>
                    <span className="font-medium text-burgundy">
                      {session.audience}
                    </span>
                  </div>

                  <h3
                    onClick={() => setDrawerSession(session)}
                    className="mt-2 cursor-pointer font-serif text-2xl font-normal text-wine transition-colors group-hover:text-burgundy md:text-3xl"
                  >
                    {session.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-wine/75">
                    {session.impactSummary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dusty bg-blushSoft/65 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setDrawerSession(session)}
                  className="text-xs font-medium tracking-[0.06em] text-wine underline-offset-4 hover:text-burgundy hover:underline"
                >
                  View Case Study
                </button>

                <button
                  type="button"
                  onClick={() => handleBookSimilar(session)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-[11px] font-medium tracking-[0.04em] text-blush transition-colors hover:bg-wine"
                >
                  <span>Book Similar Session</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Verified Impact & Virtual Coaching Strip */}
      <div className="mt-14 rounded-2xl border border-dusty bg-blushSoft p-6 md:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-burgundy">
              <Quote className="h-3.5 w-3.5" />
              <span>Verified Attendee Impact</span>
            </div>
            <p className="mt-3 font-serif text-2xl font-light leading-snug text-wine md:text-3xl">
              “A transformative session on professional presence and making an
              unforgettable first impression.”
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-wine/70">
              — Corporate Workshop Attendee · Executive Presence Series
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            <div className="flex items-center gap-3 rounded-xl border border-dusty bg-blush px-4 py-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-dusty text-burgundy">
                <Video className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-wine">
                  1-on-1 Virtual Styling
                </p>
                <p className="text-[11px] text-wine/70">
                  Zoom &amp; Meet private image coaching
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-dusty bg-blush px-4 py-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-dusty text-burgundy">
                <Briefcase className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-wine">
                  Corporate Leadership Training
                </p>
                <p className="text-[11px] text-wine/70">
                  Teams, universities &amp; executive summits
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-dusty bg-blush px-4 py-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-dusty text-burgundy">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-wine">
                  Wardrobe Audits
                </p>
                <p className="text-[11px] text-wine/70">
                  Closet detox &amp; capsule architecture
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SessionDrawer
        session={drawerSession}
        onClose={() => setDrawerSession(null)}
        onBookSimilar={handleBookSimilar}
      />
    </section>
  );
}
