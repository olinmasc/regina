'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { BodyShape } from '@/types';
import {
  BODY_SHAPE_GUIDES,
  BODY_SHAPE_LIST,
  BODY_SHAPE_QUIZ,
  calculateBodyShape,
} from '@/lib/body-shapes';
import { SilhouetteSVG } from './SilhouetteSVGs';
import { ReadMore } from '@/components/ui/ReadMore';

interface StepBodyShapeProps {
  selected: BodyShape;
  onSelect: (shape: BodyShape) => void;
  onNext: () => void;
}

export function StepBodyShape({
  selected,
  onSelect,
  onNext,
}: StepBodyShapeProps) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [widthAns, setWidthAns] = useState('same');
  const [waistAns, setWaistAns] = useState('curved');

  const guide = BODY_SHAPE_GUIDES[selected];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium text-ink">
            Pick your body shape
          </h2>
          <p className="mt-1 text-base text-muted">
            Every body shape looks great—this helps match fits that feel best.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowQuiz((v) => !v)}
          className="self-start rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent sm:self-auto"
        >
          {showQuiz ? 'Close helper' : 'Not sure? Quick quiz'}
        </button>
      </div>

      {showQuiz && (
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {BODY_SHAPE_QUIZ.map((q) => (
              <div key={q.id}>
                <p className="text-sm font-medium text-ink">{q.question}</p>
                <div className="mt-2 space-y-2">
                  {q.options.map((opt) => {
                    const current = q.id === 'width' ? widthAns : waistAns;
                    const active = current === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          q.id === 'width'
                            ? setWidthAns(opt.value)
                            : setWaistAns(opt.value)
                        }
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm ${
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
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onSelect(calculateBodyShape({ width: widthAns, waist: waistAns }));
              setShowQuiz(false);
            }}
            className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accentDark"
          >
            Select my body shape
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {BODY_SHAPE_LIST.map((item) => {
          const active = selected === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`relative flex flex-col items-center rounded-2xl border p-4 text-center transition-colors ${
                active
                  ? 'border-accent bg-surface ring-1 ring-accent'
                  : 'border-line bg-surface/60 hover:border-accent/60'
              }`}
            >
              {active && (
                <span className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                  <Check className="h-3 w-3" />
                </span>
              )}
              <SilhouetteSVG type={item.id} active={active} />
              <span className="mt-2 font-serif text-lg font-medium text-ink">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected body shape short positive summary */}
      <div className="rounded-2xl border border-line bg-surface p-5">
        <p className="text-base font-medium text-ink">{guide.name}</p>
        <p className="mt-1 text-sm text-muted">{guide.summary}</p>
        <ReadMore openLabel="Read fit tips">
          <ul className="space-y-1">
            {guide.fitTips.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
            {guide.indianWearTips.map((tip) => (
              <li key={tip}>• Indian wear: {tip}</li>
            ))}
          </ul>
        </ReadMore>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-accent px-8 py-3.5 text-base font-medium text-white hover:bg-accentDark"
        >
          Next: Occasion
        </button>
      </div>
    </div>
  );
}
