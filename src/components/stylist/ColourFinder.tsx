'use client';

import React, { useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { ColourUndertone } from '@/types';
import {
  calculateUndertone,
  COLOUR_QUIZ,
  UNDERTONE_GUIDES,
} from '@/lib/colour-finder';
import { ReadMore } from '@/components/ui/ReadMore';

interface ColourFinderProps {
  selectedUndertone: ColourUndertone | null;
  onSaveUndertone: (undertone: ColourUndertone) => void;
  onUseInBuilder: () => void;
}

export function ColourFinder({
  selectedUndertone,
  onSaveUndertone,
  onUseInBuilder,
}: ColourFinderProps) {
  const [veins, setVeins] = useState<ColourUndertone>('neutral');
  const [jewelry, setJewelry] = useState<ColourUndertone>('neutral');
  const [white, setWhite] = useState<ColourUndertone>('neutral');
  const [result, setResult] = useState<ColourUndertone | null>(
    selectedUndertone
  );

  const activeGuide = result ? UNDERTONE_GUIDES[result] : null;

  const handleFind = () => {
    const computed = calculateUndertone({ veins, jewelry, white });
    setResult(computed);
    onSaveUndertone(computed);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-medium text-ink">
          Colour Palette Finder
        </h2>
        <p className="mt-1 text-base text-muted">
          Answer 3 quick questions to find the colours that brighten your face.
        </p>
      </div>

      {/* 3-Question Card */}
      <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        {COLOUR_QUIZ.map((q, idx) => {
          const current =
            q.id === 'veins' ? veins : q.id === 'jewelry' ? jewelry : white;
          return (
            <div key={q.id}>
              <p className="text-sm font-medium text-ink">
                {idx + 1}. {q.question}
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {q.options.map((opt) => {
                  const active = current === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        if (q.id === 'veins') setVeins(opt.value);
                        else if (q.id === 'jewelry') setJewelry(opt.value);
                        else setWhite(opt.value);
                      }}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? 'border-accent bg-accent/10 font-medium text-ink'
                          : 'border-line bg-cream text-muted hover:border-accent'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div className="pt-1">
          <button
            type="button"
            onClick={handleFind}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-accentDark sm:w-auto"
          >
            <Palette className="h-4 w-4" />
            <span>Show my colour palette</span>
          </button>
        </div>
      </div>

      {/* Result Palette */}
      {activeGuide && (
        <div className="rounded-2xl border border-accent/40 bg-surface p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                Your Undertone: {activeGuide.label}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
                {activeGuide.headline}
              </h3>
            </div>
            <span className="inline-flex self-start items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-xs font-medium text-accent sm:self-auto">
              <Check className="h-3.5 w-3.5" />
              <span>Saved on this device</span>
            </span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {activeGuide.summary}
          </p>

          {/* 8 Colour Swatches */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {activeGuide.swatches.map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden rounded-xl border border-line bg-cream"
              >
                <div
                  className="h-14 w-full border-b border-line/60"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="px-3 py-2">
                  <p className="text-xs font-medium text-ink">{swatch.name}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-cream/70 p-3.5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Best Neutrals
              </p>
              <p className="mt-1 text-sm text-ink">
                {activeGuide.bestNeutrals.join(' · ')}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-cream/70 p-3.5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Best Metals
              </p>
              <p className="mt-1 text-sm text-ink">{activeGuide.bestMetals}</p>
            </div>
          </div>

          <ReadMore openLabel="Read Indian & Western wear tips">
            <p>
              <strong className="text-ink">Indian wear:</strong>{' '}
              {activeGuide.indianTip}
            </p>
            <p>
              <strong className="text-ink">Western wear:</strong>{' '}
              {activeGuide.westernTip}
            </p>
          </ReadMore>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onUseInBuilder}
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accentDark"
            >
              Use in Outfit Builder
            </button>
            <button
              type="button"
              onClick={() => {
                const nextOrder: ColourUndertone[] = ['warm', 'cool', 'neutral'];
                const next =
                  nextOrder[(nextOrder.indexOf(activeGuide.id) + 1) % 3];
                setResult(next);
                onSaveUndertone(next);
              }}
              className="rounded-full border border-line bg-surface px-5 py-3 text-sm text-ink hover:border-accent"
            >
              Compare Warm / Cool / Neutral
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
