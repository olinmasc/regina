'use client';

import React, { useState } from 'react';
import {
  BodyShape,
  DetectedGarment,
  OccasionType,
  StylistResultPayload,
} from '@/types';
import { StepBodyShape } from '@/components/stylist/StepBodyShape';
import { StepOccasion } from '@/components/stylist/StepOccasion';
import { StepUploadClothes } from '@/components/stylist/StepUploadClothes';
import { OutfitResults } from '@/components/stylist/OutfitResults';
import { FadeUp, TabPillGlide } from '@/components/motion';

const STEPS = [
  { id: '1', label: '1. Body shape' },
  { id: '2', label: '2. Occasion' },
  { id: '3', label: '3. Upload clothes' },
];

export default function StylistPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [bodyShape, setBodyShape] = useState<BodyShape>('hourglass');
  const [occasion, setOccasion] = useState<OccasionType>('Office / Work');
  const [garments, setGarments] = useState<DetectedGarment[]>([]);
  const [loadingOutfits, setLoadingOutfits] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<StylistResultPayload | null>(null);

  const handleGetOutfits = async () => {
    setLoadingOutfits(true);
    setError('');
    try {
      const usable = garments.filter((g) => g.isClothing && g.isClear);
      const res = await fetch('/api/style-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bodyShape,
          occasion,
          garments: usable.map((g) => ({
            id: g.id,
            imageDataUrl: g.imageDataUrl,
            shortName: g.shortName,
            itemType: g.itemType,
            color: g.color,
            pattern: g.pattern,
            fabric: g.fabric,
            formality: g.formality,
            isClothing: g.isClothing,
            isClear: g.isClear,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not build outfits. Please try again.');
      } else {
        setResult(data as StylistResultPayload);
        setStep(4);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setError('Network error while building outfits. Please tap Get Outfits again.');
    } finally {
      setLoadingOutfits(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-12">
      <FadeUp immediate>
        <div className="mb-8 border-b border-line pb-5">
          <h1 className="font-serif text-4xl font-medium text-ink">AI Stylist</h1>
          <p className="mt-1 text-base text-muted">
            Upload photos of clothes you own to get wearable outfit ideas.
          </p>

          {/* 3-step indicator with Tab Pill Glide */}
          <div className="mt-5">
            <TabPillGlide
              layoutId="stylist-step-pill"
              size="sm"
              ariaLabel="Stylist steps"
              value={String(step === 4 ? 3 : step)}
              onChange={(val) => setStep(Number(val) as 1 | 2 | 3)}
              options={STEPS.map((s) => ({
                id: s.id,
                label: s.label,
                disabled: Number(s.id) > step && !result,
              }))}
            />
          </div>
        </div>
      </FadeUp>

      {error && (
        <div className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {step === 1 && (
        <StepBodyShape
          selected={bodyShape}
          onSelect={setBodyShape}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <StepOccasion
          selected={occasion}
          onSelect={setOccasion}
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <StepUploadClothes
          garments={garments}
          onChangeGarments={setGarments}
          onBack={() => setStep(2)}
          onGetOutfits={handleGetOutfits}
          loadingOutfits={loadingOutfits}
        />
      )}

      {step === 4 && result && (
        <OutfitResults
          bodyShape={bodyShape}
          occasion={occasion}
          garments={garments}
          result={result}
          onEditClothes={() => setStep(3)}
          onStartOver={() => {
            setGarments([]);
            setResult(null);
            setStep(1);
          }}
        />
      )}
    </section>
  );
}
