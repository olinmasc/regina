'use client';

import React, { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';
import {
  BodyShape,
  ColourUndertone,
  DetectedGarment,
  OccasionType,
  StyleGender,
  StylistResultPayload,
} from '@/types';
import {
  clearSavedCloset,
  loadSavedCloset,
  loadSavedUndertone,
  saveClosetLocally,
  saveUndertoneLocally,
} from '@/lib/closet-storage';
import { UNDERTONE_GUIDES } from '@/lib/colour-finder';
import { StepBodyShape } from '@/components/stylist/StepBodyShape';
import { StepOccasion } from '@/components/stylist/StepOccasion';
import { StepUploadClothes } from '@/components/stylist/StepUploadClothes';
import { OutfitResults } from '@/components/stylist/OutfitResults';
import { ColourFinder } from '@/components/stylist/ColourFinder';
import { FadeUp, TabPillGlide } from '@/components/motion';

type StylistMode = 'builder' | 'colour';

const STEPS = [
  { id: '1', label: '1. Body shape' },
  { id: '2', label: '2. Occasion' },
  { id: '3', label: '3. Upload clothes' },
];

export default function StylistPage() {
  const [mode, setMode] = useState<StylistMode>('builder');
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [gender, setGender] = useState<StyleGender>('women');
  const [bodyShape, setBodyShape] = useState<BodyShape>('hourglass');
  const [occasion, setOccasion] = useState<OccasionType>('Office / Work');
  const [undertone, setUndertone] = useState<ColourUndertone | null>(null);
  const [garments, setGarments] = useState<DetectedGarment[]>([]);
  const [closetHydrated, setClosetHydrated] = useState(false);
  const [loadingOutfits, setLoadingOutfits] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<StylistResultPayload | null>(null);

  // Hydrate saved closet & colour undertone from localStorage
  useEffect(() => {
    const savedCloset = loadSavedCloset();
    if (savedCloset.length > 0) {
      setGarments(savedCloset);
    }
    const savedTone = loadSavedUndertone();
    if (savedTone) {
      setUndertone(savedTone);
    }
    setClosetHydrated(true);
  }, []);

  // Persist settled wardrobe items locally whenever they change
  useEffect(() => {
    if (!closetHydrated) return;
    const isBusy = garments.some(
      (g) => g.analysisStatus === 'analyzing' || g.analysisStatus === 'resizing'
    );
    if (isBusy) return;
    void saveClosetLocally(garments);
  }, [garments, closetHydrated]);

  const handleSaveUndertone = (nextTone: ColourUndertone) => {
    setUndertone(nextTone);
    saveUndertoneLocally(nextTone);
  };

  const handleClearSavedCloset = () => {
    setGarments([]);
    clearSavedCloset();
    setResult(null);
  };

  const handleGetOutfits = async () => {
    setLoadingOutfits(true);
    setError('');
    try {
      const usable = garments.filter((g) => g.isClothing && g.isClear);
      const res = await fetch('/api/style-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gender,
          undertone: undertone || undefined,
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
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 md:py-12">
      <FadeUp immediate>
        <div className="mb-7 border-b border-line pb-5 sm:mb-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-3xl font-medium text-ink sm:text-4xl">
                AI Stylist
              </h1>
              <p className="mt-1 text-sm text-muted sm:text-base">
                Build outfits from your own closet or find colours that brighten
                your face.
              </p>
            </div>

            <TabPillGlide<StylistMode>
              layoutId="stylist-top-mode"
              size="sm"
              ariaLabel="AI Stylist tools"
              value={mode}
              onChange={setMode}
              options={[
                { id: 'builder', label: 'Outfit Builder' },
                { id: 'colour', label: 'Colour Finder' },
              ]}
            />
          </div>

          {/* Active undertone badge + step pills (builder mode only) */}
          {mode === 'builder' && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <TabPillGlide
                layoutId="stylist-step-pill"
                size="sm"
                ariaLabel="Stylist steps"
                value={String(step === 4 ? 3 : step)}
                onChange={(val) => setStep(Number(val) as 1 | 2 | 3)}
                options={STEPS.map((s) => ({
                  id: s.id,
                  label: s.label,
                  disabled: Number(s.id) > step && !result && garments.length === 0,
                }))}
              />

              {undertone && (
                <button
                  type="button"
                  onClick={() => setMode('colour')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-blush/50 px-3 py-1 text-xs font-medium text-accent hover:border-accent"
                >
                  <Palette className="h-3.5 w-3.5" />
                  <span>{UNDERTONE_GUIDES[undertone].label} palette active</span>
                </button>
              )}
            </div>
          )}
        </div>
      </FadeUp>

      {mode === 'colour' ? (
        <ColourFinder
          selectedUndertone={undertone}
          onSaveUndertone={handleSaveUndertone}
          onUseInBuilder={() => setMode('builder')}
        />
      ) : (
        <>
          {error && (
            <div className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {step === 1 && (
            <StepBodyShape
              gender={gender}
              onGenderChange={setGender}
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
              onClearCloset={handleClearSavedCloset}
              onBack={() => setStep(2)}
              onGetOutfits={handleGetOutfits}
              loadingOutfits={loadingOutfits}
            />
          )}

          {step === 4 && result && (
            <OutfitResults
              gender={gender}
              undertone={undertone}
              bodyShape={bodyShape}
              occasion={occasion}
              garments={garments}
              result={result}
              onEditClothes={() => setStep(3)}
              onStartOver={() => {
                setResult(null);
                setStep(1);
              }}
            />
          )}
        </>
      )}
    </section>
  );
}
