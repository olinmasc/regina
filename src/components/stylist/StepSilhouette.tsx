'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, HelpCircle, Sparkles, X } from 'lucide-react';
import { BodyType } from '@/types';
import {
  BODY_TYPE_LIST,
  PROPORTION_QUIZ_QUESTIONS,
  SILHOUETTE_BLUEPRINTS,
  scoreProportionQuiz,
} from '@/lib/silhouettes';
import { SilhouetteSVG } from './SilhouetteSVGs';

interface StepSilhouetteProps {
  selectedBodyType: BodyType;
  onSelect: (bodyType: BodyType) => void;
  onContinue: () => void;
}

export function StepSilhouette({
  selectedBodyType,
  onSelect,
  onContinue,
}: StepSilhouetteProps) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({
    shoulders_hips: 'balanced',
    waist_definition: 'defined',
    weight_distribution: 'gap_waist',
  });
  const [quizExplanation, setQuizExplanation] = useState<string | null>(null);

  const blueprint = SILHOUETTE_BLUEPRINTS[selectedBodyType];

  const handleApplyQuiz = () => {
    const result = scoreProportionQuiz({
      shoulders_hips: answers.shoulders_hips,
      waist_definition: answers.waist_definition,
      weight_distribution: answers.weight_distribution,
    });
    onSelect(result.bodyType);
    setQuizExplanation(result.explanation);
    setQuizOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header + Quiz Trigger */}
      <div className="flex flex-col justify-between gap-4 border-b border-dusty pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
            Step 01 · Proportion Analysis
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-wine md:text-4xl">
            Select Your <span className="italic">Silhouette</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-wine/75">
            Every proportion carries its own architectural advantage. Choose
            your silhouette below or let our 30-second quiz calculate it for you.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setQuizOpen((v) => !v)}
          className="inline-flex items-center gap-2 self-start rounded-full border border-dusty bg-blushSoft px-5 py-2.5 text-xs tracking-[0.06em] text-wine transition-colors hover:border-burgundy md:self-auto"
        >
          <HelpCircle className="h-3.5 w-3.5 text-burgundy" />
          <span>
            {quizOpen ? 'Close Quiz' : 'Not sure? 30s Proportion Quiz'}
          </span>
        </button>
      </div>

      {/* Expandable 30-Second Proportion Quiz */}
      <AnimatePresence>
        {quizOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-dusty bg-blushSoft p-6 md:p-8">
              <div className="flex items-center justify-between border-b border-dusty pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-burgundy">
                    Atelier Diagnostic
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-wine">
                    30-Second Proportion Quiz
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQuizOpen(false)}
                  className="p-1.5 text-wine/70 hover:text-wine"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {PROPORTION_QUIZ_QUESTIONS.map((q, qIdx) => (
                  <div key={q.id} className="space-y-3">
                    <p className="text-xs font-medium text-wine">
                      <span className="mr-1.5 font-serif text-burgundy">
                        0{qIdx + 1}.
                      </span>
                      {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const active = answers[q.id] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: opt.value,
                              }))
                            }
                            className={`w-full rounded-xl border p-3 text-left transition-colors ${
                              active
                                ? 'border-burgundy bg-blush'
                                : 'border-dusty bg-blush/60 hover:border-rose'
                            }`}
                          >
                            <p className="text-xs font-medium text-wine">
                              {opt.label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-wine/70">
                              {opt.hint}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleApplyQuiz}
                  className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-blush transition-colors hover:bg-wine"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Calculate My Silhouette</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {quizExplanation && (
        <div className="flex items-start gap-3 rounded-xl border border-dusty bg-blushSoft p-4 text-sm text-wine">
          <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-burgundy" />
          <p>
            <span className="font-medium">Quiz Match — {blueprint.name}:</span>{' '}
            {quizExplanation}
          </p>
        </div>
      )}

      {/* 5 Interactive Silhouette Cards */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
        {BODY_TYPE_LIST.map((item) => {
          const active = selectedBodyType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect(item.id);
                setQuizExplanation(null);
              }}
              className={`group relative flex flex-col items-center rounded-2xl border p-5 text-center transition-all ${
                active
                  ? 'border-burgundy bg-dusty/55 shadow-sm'
                  : 'border-dusty bg-blush hover:border-rose hover:bg-blushSoft'
              }`}
            >
              {active && (
                <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-burgundy text-blush">
                  <Check className="h-3 w-3" />
                </span>
              )}
              <SilhouetteSVG
                type={item.id}
                active={active}
                className="h-24 w-16 transition-transform duration-300 group-hover:scale-105"
              />
              <h3 className="mt-3 font-serif text-xl text-wine">
                {item.name}
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-wine/70">
                {item.editorialTitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Personalized Silhouette & Fit Blueprint Card */}
      <motion.div
        key={blueprint.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl border border-dusty bg-blushSoft p-6 md:p-8"
      >
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-burgundy">
              Your Silhouette &amp; Fit Blueprint
            </p>
            <h3 className="mt-1.5 font-serif text-3xl font-light text-wine">
              {blueprint.name} —{' '}
              <span className="italic">{blueprint.editorialTitle}</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-wine/80">
              {blueprint.proportionsSummary}
            </p>
            <div className="mt-5 border-l-2 border-burgundy pl-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-burgundy">
                Regina’s Golden Rule
              </p>
              <p className="mt-1 font-serif text-lg italic text-wine">
                “{blueprint.reginaRule}”
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:col-span-7">
            <div className="rounded-xl border border-dusty bg-blush p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                Best Necklines
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-wine/80">
                {blueprint.idealNecklines.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-dusty bg-blush p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                Blazer &amp; Top Cuts
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-wine/80">
                {blueprint.tailoringCuts.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-dusty bg-blush p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                Trouser Rises
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-wine/80">
                {blueprint.trouserRises.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-dusty bg-blush p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                Hemlines &amp; Lengths
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-wine/80">
                {blueprint.idealHemlines.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-dusty bg-blush p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                Fabric Weights
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-wine/80">
                {blueprint.recommendedFabrics.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-dusty bg-blush p-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                Proportion Tricks
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-wine/80">
                {blueprint.proportionTricks.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-blush shadow-sm transition-colors hover:bg-wine"
        >
          <span>Continue to Aesthetic &amp; Occasion</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
