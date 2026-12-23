'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { OccasionType } from '@/types';
import { OCCASION_LIST } from '@/lib/body-shapes';

interface StepOccasionProps {
  selected: OccasionType;
  onSelect: (occasion: OccasionType) => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepOccasion({
  selected,
  onSelect,
  onBack,
  onNext,
}: StepOccasionProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-medium text-ink">
          Where are you going?
        </h2>
        <p className="mt-1 text-base text-muted">
          Choose the occasion so outfits match how formal or relaxed it is.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OCCASION_LIST.map((occ) => {
          const active = selected === occ.id;
          return (
            <button
              key={occ.id}
              type="button"
              onClick={() => onSelect(occ.id)}
              className={`relative rounded-2xl border p-5 text-left transition-colors ${
                active
                  ? 'border-accent bg-surface ring-1 ring-accent'
                  : 'border-line bg-surface/60 hover:border-accent/60'
              }`}
            >
              {active && (
                <span className="absolute right-3.5 top-3.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                  <Check className="h-3 w-3" />
                </span>
              )}
              <p className="font-serif text-2xl font-medium text-ink">
                {occ.id}
              </p>
              <p className="mt-1 text-sm text-muted">{occ.helper}</p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium text-ink hover:border-accent"
        >
          Back
        </button>

        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-accent px-8 py-3.5 text-base font-medium text-white hover:bg-accentDark"
        >
          Next: Upload Clothes
        </button>
      </div>
    </div>
  );
}
