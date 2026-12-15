'use client';

import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Loader2,
  Scissors,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { GarmentCategory, UploadedGarment } from '@/types';
import { DEMO_WARDROBE_GARMENTS } from '@/lib/seed-data';
import {
  compressImageToDataUrl,
  removeGarmentBackground,
} from '@/lib/background-removal';

const GARMENT_CATEGORIES: GarmentCategory[] = [
  'Top',
  'Bottom',
  'Outerwear',
  'Dress',
  'Footwear',
  'Bag',
  'Jewelry',
  'Accessory',
];

interface StepClosetUploadProps {
  garments: UploadedGarment[];
  onChangeGarments: React.Dispatch<React.SetStateAction<UploadedGarment[]>>;
  onBack: () => void;
  onGenerateLooks: () => void;
  generating: boolean;
}

export function StepClosetUpload({
  garments,
  onChangeGarments,
  onBack,
  onGenerateLooks,
  generating,
}: StepClosetUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [autoCutout, setAutoCutout] = useState(true);
  const [dragActive, setDragActive] = useState(false);
  const [processingIds, setProcessingIds] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleLoadDemoWardrobe = () => {
    onChangeGarments(DEMO_WARDROBE_GARMENTS);
    setStatusMessage(
      '6 curated studio garments loaded. Adjust categories or generate your 3 looks.'
    );
  };

  const processFiles = async (files: FileList | File[]) => {
    const validFiles = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, Math.max(0, 8 - garments.length));

    if (validFiles.length === 0) {
      setStatusMessage(
        garments.length >= 8
          ? 'Maximum 8 garments per session reached.'
          : 'Please select JPG, PNG, or WEBP garment photos.'
      );
      return;
    }

    setStatusMessage('');

    for (const file of validFiles) {
      const id = `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const cleanLabel = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .slice(0, 36);

      const immediatePreview = await compressImageToDataUrl(file, 900);
      const placeholder: UploadedGarment = {
        id,
        label: cleanLabel || 'Uploaded Piece',
        category: 'Top',
        imageDataUrl: immediatePreview,
        cutoutApplied: false,
      };

      onChangeGarments((prev) => [...prev, placeholder].slice(0, 8));

      if (autoCutout) {
        setProcessingIds((prev) => ({ ...prev, [id]: true }));
        const result = await removeGarmentBackground(file);
        onChangeGarments((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  imageDataUrl: result.dataUrl,
                  cutoutApplied: result.cutoutApplied,
                }
              : item
          )
        );
        setProcessingIds((prev) => {
          const copy = { ...prev };
          delete copy[id];
          return copy;
        });
      }
    }
  };

  const isAnyProcessing = Object.keys(processingIds).length > 0;
  const canGenerate = garments.length >= 2 && !isAnyProcessing && !generating;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-dusty pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
            Step 03 · Digitize Your Closet
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-wine md:text-4xl">
            Upload <span className="italic">2 to 8 Pieces</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-wine/75">
            Upload snapshots from your phone or try our curated studio
            wardrobe in one click.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadDemoWardrobe}
          className="inline-flex items-center gap-2 self-start rounded-full border border-burgundy/40 bg-blushSoft px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-burgundy hover:text-blush md:self-auto"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Try Demo Closet</span>
        </button>
      </div>

      {/* Background Removal Toggle & Dropzone */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dusty bg-blushSoft px-4 py-3">
          <div className="flex items-center gap-2.5 text-xs text-wine">
            <Scissors className="h-4 w-4 text-burgundy" />
            <span>
              <strong>Auto Editorial Cutout</strong> (in-browser WASM background
              removal)
            </span>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.16em] text-wine">
            <input
              type="checkbox"
              checked={autoCutout}
              onChange={(e) => setAutoCutout(e.target.checked)}
              className="h-4 w-4 accent-burgundy"
            />
            <span>{autoCutout ? 'Enabled' : 'Original Photo'}</span>
          </label>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center transition-colors md:p-12 ${
            dragActive
              ? 'border-burgundy bg-dusty/45'
              : 'border-rose/60 bg-blush hover:border-burgundy hover:bg-blushSoft/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => {
              if (e.target.files) processFiles(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dusty bg-blushSoft text-burgundy">
            <Upload className="h-5 w-5" />
          </div>
          <p className="mt-4 font-serif text-2xl text-wine">
            Drop garment photos or tap to capture
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-wine/75">
            <Camera className="h-3.5 w-3.5 text-burgundy" />
            <span>
              Tops, trousers, blazers, dresses, heels &amp; bags · {garments.length}/8
              added
            </span>
          </p>
        </div>
      </div>

      {statusMessage && (
        <p className="text-xs uppercase tracking-[0.16em] text-burgundy">
          {statusMessage}
        </p>
      )}

      {/* Floating Cutout Grid */}
      {garments.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {garments.map((item) => {
            const busy = Boolean(processingIds[item.id]);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-dusty bg-blush p-3.5 shadow-sm"
              >
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-blushSoft p-3">
                  <img
                    src={item.imageDataUrl}
                    alt={item.label}
                    className={`max-h-full max-w-full object-contain transition-opacity ${
                      busy ? 'opacity-45' : 'opacity-100 mix-blend-multiply'
                    }`}
                  />
                  {busy && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-blush/80 text-wine">
                      <Loader2 className="h-5 w-5 animate-spin text-burgundy" />
                      <span className="mt-2 text-[10px] uppercase tracking-[0.18em]">
                        Cutting out...
                      </span>
                    </div>
                  )}
                  {!busy && (
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-blush/95 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-wine">
                      <CheckCircle2 className="h-2.5 w-2.5 text-burgundy" />
                      {item.cutoutApplied ? 'Cutout Ready' : 'Original'}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={`Remove ${item.label}`}
                    onClick={() =>
                      onChangeGarments((prev) =>
                        prev.filter((g) => g.id !== item.id)
                      )
                    }
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-blush/95 text-wine/75 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) =>
                      onChangeGarments((prev) =>
                        prev.map((g) =>
                          g.id === item.id ? { ...g, label: e.target.value } : g
                        )
                      )
                    }
                    className="w-full border-b border-dusty bg-transparent pb-1 text-xs font-medium text-wine focus:border-burgundy focus:outline-none"
                  />
                  <select
                    value={item.category}
                    onChange={(e) =>
                      onChangeGarments((prev) =>
                        prev.map((g) =>
                          g.id === item.id
                            ? {
                                ...g,
                                category: e.target.value as GarmentCategory,
                              }
                            : g
                        )
                      )
                    }
                    className="w-full rounded-lg border border-dusty bg-blushSoft px-2 py-1 text-[11px] uppercase tracking-[0.12em] text-wine/85 focus:border-burgundy focus:outline-none"
                  >
                    {GARMENT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Navigation & Generate Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dusty pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-dusty bg-blushSoft px-5 py-3 text-xs uppercase tracking-[0.16em] text-wine hover:border-burgundy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Aesthetic</span>
        </button>

        <button
          type="button"
          disabled={!canGenerate}
          onClick={onGenerateLooks}
          className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-blush transition-colors hover:bg-wine disabled:cursor-not-allowed disabled:opacity-45"
        >
          {generating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Composing Your 3 Looks...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>
                {garments.length < 2
                  ? 'Add At Least 2 Garments'
                  : 'Curate 3 Editorial Looks'}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
