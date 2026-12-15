'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AestheticVibe, OccasionType } from '@/types';
import { AESTHETIC_VIBES, OCCASIONS } from '@/lib/silhouettes';

interface StepAestheticProps {
  selectedAesthetic: AestheticVibe;
  selectedOccasion: OccasionType;
  onSelectAesthetic: (vibe: AestheticVibe) => void;
  onSelectOccasion: (occ: OccasionType) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function StepAesthetic({
  selectedAesthetic,
  selectedOccasion,
  onSelectAesthetic,
  onSelectOccasion,
  onBack,
  onContinue,
}: StepAestheticProps) {
  return (
    <div className="space-y-10">
      <div className="border-b border-dusty pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
          Step 02 · Visual Direction
        </p>
        <h2 className="mt-2 font-serif text-3xl font-light text-wine md:text-4xl">
          Define Your <span className="italic">Aesthetic &amp; Occasion</span>
        </h2>
        <p className="mt-2 max-w-xl text-sm text-wine/75">
          Set the editorial mood for how Regina’s AI studio combines your
          existing garments and recommends finishing pieces.
        </p>
      </div>

      {/* Aesthetic Vibe Grid */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-wine">
          Target Aesthetic
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AESTHETIC_VIBES.map((vibe) => {
            const active = selectedAesthetic === vibe.id;
            return (
              <button
                key={vibe.id}
                type="button"
                onClick={() => onSelectAesthetic(vibe.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border text-left transition-all ${
                  active
                    ? 'border-burgundy bg-dusty/45 shadow-sm ring-1 ring-burgundy'
                    : 'border-dusty bg-blush hover:border-rose hover:bg-blushSoft/60'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-dusty bg-blushSoft">
                  <img
                    src={vibe.imageUrl}
                    alt={vibe.id}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  {active && (
                    <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-burgundy text-blush shadow">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h4 className="font-serif text-2xl font-normal text-wine">
                      {vibe.id}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-wine/75">
                      {vibe.subtitle}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-dusty pt-3 text-[10px] uppercase tracking-[0.2em] text-burgundy">
                    {vibe.paletteNote}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasion Selector */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-wine">
          Primary Occasion
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OCCASIONS.map((occ) => {
            const active = selectedOccasion === occ.id;
            return (
              <button
                key={occ.id}
                type="button"
                onClick={() => onSelectOccasion(occ.id)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  active
                    ? 'border-burgundy bg-burgundy text-blush'
                    : 'border-dusty bg-blushSoft text-wine hover:border-rose'
                }`}
              >
                <p className={`font-serif text-xl ${active ? 'text-blush' : 'text-wine'}`}>
                  {occ.id}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    active ? 'text-dusty' : 'text-wine/75'
                  }`}
                >
                  {occ.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dusty pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-dusty bg-blushSoft px-5 py-3 text-xs uppercase tracking-[0.16em] text-wine hover:border-burgundy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Silhouette</span>
        </button>

        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-blush transition-colors hover:bg-wine"
        >
          <span>Digitize Your Closet</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
