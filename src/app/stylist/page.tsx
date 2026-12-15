'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, RotateCcw, Sparkles } from 'lucide-react';
import {
  AestheticVibe,
  BodyType,
  CuratedLook,
  OccasionType,
  StylistResponse,
  UploadedGarment,
} from '@/types';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { StepSilhouette } from '@/components/stylist/StepSilhouette';
import { StepAesthetic } from '@/components/stylist/StepAesthetic';
import { StepClosetUpload } from '@/components/stylist/StepClosetUpload';
import { OutfitMoodboardCard } from '@/components/stylist/OutfitMoodboardCard';
import { SILHOUETTE_BLUEPRINTS } from '@/lib/silhouettes';

const STEPS = [
  { id: 1, label: 'Silhouette' },
  { id: 2, label: 'Aesthetic' },
  { id: 3, label: 'Closet' },
  { id: 4, label: 'Curated Looks' },
];

export default function StylistPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [bodyType, setBodyType] = useState<BodyType>('hourglass');
  const [aesthetic, setAesthetic] = useState<AestheticVibe>(
    'Executive Power Dressing'
  );
  const [occasion, setOccasion] = useState<OccasionType>(
    'Boardroom / Executive'
  );
  const [garments, setGarments] = useState<UploadedGarment[]>([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [looks, setLooks] = useState<CuratedLook[]>([]);
  const [aiMode, setAiMode] = useState<'gemini' | 'atelier_curated'>(
    'atelier_curated'
  );

  const handleGenerateLooks = async () => {
    setGenerating(true);
    setError('');
    try {
      const res = await fetch('/api/style-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bodyType,
          aesthetic,
          occasion,
          garments: garments.map((g) => ({
            id: g.id,
            label: g.label,
            category: g.category,
            imageDataUrl: g.imageDataUrl,
          })),
        }),
      });
      const data = (await res.json()) as StylistResponse & { error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not compose looks right now.');
      } else {
        setLooks(data.looks);
        setAiMode(data.mode);
        setStep(4);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setError('Network error while connecting to Regina’s Atelier.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-blush text-wine/85">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        {/* Atelier Stepper Bar */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-dusty pb-6 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-burgundy">
              Regina Pinto · Interactive Studio
            </p>
            <h1 className="mt-1 font-serif text-3xl font-light text-wine md:text-4xl">
              Personal AI Wardrobe Stylist
            </h1>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {STEPS.map((s) => {
              const active = step === s.id;
              const unlocked = s.id <= step || (s.id === 4 && looks.length > 0);
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && setStep(s.id as 1 | 2 | 3 | 4)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? 'border-burgundy bg-burgundy text-blush'
                      : unlocked
                        ? 'border-dusty bg-blushSoft text-wine hover:border-rose'
                        : 'cursor-not-allowed border-dusty/60 bg-blush text-rose/60'
                  }`}
                >
                  <span className={`font-serif ${active ? 'text-dusty' : 'text-burgundy'}`}>
                    0{s.id}
                  </span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <StepSilhouette
                selectedBodyType={bodyType}
                onSelect={setBodyType}
                onContinue={() => setStep(2)}
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <StepAesthetic
                selectedAesthetic={aesthetic}
                selectedOccasion={occasion}
                onSelectAesthetic={setAesthetic}
                onSelectOccasion={setOccasion}
                onBack={() => setStep(1)}
                onContinue={() => setStep(3)}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <StepClosetUpload
                garments={garments}
                onChangeGarments={setGarments}
                onBack={() => setStep(2)}
                onGenerateLooks={handleGenerateLooks}
                generating={generating}
              />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              {/* Results Header */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-dusty bg-blushSoft p-6 md:flex-row md:items-center">
                <div>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-burgundy">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {aiMode === 'gemini'
                        ? 'Gemini 2.5 Vision Curated'
                        : 'Atelier Curated Architecture'}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-3xl font-light text-wine">
                    Your 3 Bespoke Wardrobe Looks
                  </h2>
                  <p className="mt-1 text-xs text-wine/75">
                    {SILHOUETTE_BLUEPRINTS[bodyType].name} Silhouette ·{' '}
                    {aesthetic} · {occasion}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 rounded-full border border-dusty bg-blush px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-wine hover:border-burgundy"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Edit Closet</span>
                  </button>
                  <button
                    type="button"
                    disabled={generating}
                    onClick={handleGenerateLooks}
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-blush hover:bg-wine disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${
                        generating ? 'animate-spin' : ''
                      }`}
                    />
                    <span>{generating ? 'Refreshing...' : 'Re-Style Looks'}</span>
                  </button>
                </div>
              </div>

              {/* 3 Interactive 3D-Tilt Look Cards */}
              <div className="space-y-10">
                {looks.map((look, idx) => (
                  <OutfitMoodboardCard
                    key={look.id}
                    look={look}
                    lookNumber={idx + 1}
                    bodyType={bodyType}
                    garments={garments}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
