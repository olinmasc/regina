'use client';

import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  Scissors,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DetectedGarment,
  FormalityLevel,
  GarmentItemType,
  GarmentPattern,
} from '@/types';
import {
  COMMON_COLORS,
  deriveSlotAndCulture,
  FORMALITY_OPTIONS,
  INDIAN_ITEM_TYPES,
  PATTERN_OPTIONS,
  WESTERN_ITEM_TYPES,
} from '@/lib/body-shapes';
import {
  isClearlyUnusablePhoto,
  resizeImageTo1024,
} from '@/lib/image-resize';
import { removeBackgroundOptional } from '@/lib/background-removal';
import { ButtonToProgress, ToggleSquash } from '@/components/motion';

interface StepUploadClothesProps {
  garments: DetectedGarment[];
  onChangeGarments: React.Dispatch<React.SetStateAction<DetectedGarment[]>>;
  onClearCloset?: () => void;
  onBack: () => void;
  onGetOutfits: () => void;
  loadingOutfits: boolean;
}

export function StepUploadClothes({
  garments,
  onChangeGarments,
  onClearCloset,
  onBack,
  onGetOutfits,
  loadingOutfits,
}: StepUploadClothesProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [globalNotice, setGlobalNotice] = useState('');
  const [autoCleanBg, setAutoCleanBg] = useState(false);
  const [bgProgressMap, setBgProgressMap] = useState<Record<string, string>>({});

  const analyzePhoto = async (
    id: string,
    resizedDataUrl: string,
    meanLuminance?: number,
    stdDev?: number
  ) => {
    const start = performance.now();
    onChangeGarments((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              analysisStatus: 'analyzing',
              analysisError: undefined,
            }
          : g
      )
    );

    try {
      const res = await fetch('/api/analyze-garment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageDataUrl: resizedDataUrl,
          meanLuminance,
          stdDev,
        }),
      });
      const data = await res.json();
      const elapsed = Math.round(performance.now() - start);

      if (!res.ok) {
        onChangeGarments((prev) =>
          prev.map((g) =>
            g.id === id
              ? {
                  ...g,
                  analysisStatus: 'error',
                  analysisError:
                    data.error || 'Could not read this photo. Tap Retry or choose below.',
                  analysisTimeMs: elapsed,
                }
              : g
          )
        );
        return;
      }

      if (!data.isClothing || !data.isClear) {
        onChangeGarments((prev) =>
          prev.map((g) =>
            g.id === id
              ? {
                  ...g,
                  analysisStatus: 'unclear',
                  isClothing: Boolean(data.isClothing),
                  isClear: Boolean(data.isClear),
                  clarityMessage:
                    data.clarityMessage ||
                    'This photo is unclear or does not look like clothing. Please upload another photo.',
                  analysisTimeMs: elapsed,
                }
              : g
          )
        );
        return;
      }

      if (data.aiConfigured === false) {
        setGlobalNotice(
          'Automatic photo reading is currently unavailable. Please choose the item type, colour, and style for each photo below.'
        );
        onChangeGarments((prev) =>
          prev.map((g) =>
            g.id === id
              ? {
                  ...g,
                  analysisStatus: 'manual',
                  isClothing: true,
                  isClear: true,
                  clarityMessage: undefined,
                  analysisTimeMs: elapsed,
                }
              : g
          )
        );
        return;
      }

      const itemType = data.itemType as GarmentItemType;
      const { slot, culture } = deriveSlotAndCulture(itemType);

      onChangeGarments((prev) =>
        prev.map((g) =>
          g.id === id
            ? {
                ...g,
                analysisStatus: 'ready',
                isClothing: true,
                isClear: true,
                clarityMessage: undefined,
                itemType,
                slot,
                culture,
                color: data.color || 'Unknown',
                pattern: (data.pattern as GarmentPattern) || 'Unknown',
                fabric: data.fabric || 'Unknown',
                formality: (data.formality as FormalityLevel) || 'Casual',
                shortName: data.shortName || `${data.color || ''} ${itemType}`.trim(),
                confirmed: true,
                analysisTimeMs: elapsed,
              }
            : g
        )
      );
    } catch {
      const elapsed = Math.round(performance.now() - start);
      onChangeGarments((prev) =>
        prev.map((g) =>
          g.id === id
            ? {
                ...g,
                analysisStatus: 'error',
                analysisError: 'Network problem while reading this photo. Tap Retry.',
                analysisTimeMs: elapsed,
              }
            : g
        )
      );
    }
  };

  const handleFiles = async (files: FileList | File[]) => {
    const valid = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, Math.max(0, 10 - garments.length));

    if (valid.length === 0) {
      setGlobalNotice(
        garments.length >= 10
          ? 'You can upload up to 10 items at a time.'
          : 'Please choose JPG, PNG, or WEBP photos.'
      );
      return;
    }

    setGlobalNotice('');

    // Resize all photos to ~1024px first, show immediately, then analyze in parallel
    const prepared = await Promise.all(
      valid.map(async (file) => {
        const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        try {
          const resized = await resizeImageTo1024(file, 1024, 0.82);
          const localIssue = isClearlyUnusablePhoto(resized.stats);
          const defaultType: GarmentItemType = 'Shirt / Top';
          const { slot, culture } = deriveSlotAndCulture(defaultType);

          const garment: DetectedGarment = {
            id,
            imageDataUrl: resized.dataUrl,
            stats: resized.stats,
            analysisStatus: localIssue ? 'unclear' : 'analyzing',
            isClothing: !localIssue,
            isClear: !localIssue,
            clarityMessage: localIssue || undefined,
            itemType: defaultType,
            slot,
            culture,
            color: 'Unknown',
            pattern: 'Unknown',
            fabric: 'Unknown',
            formality: 'Casual',
            shortName: 'Uploaded item',
            confirmed: !localIssue,
            analysisTimeMs: resized.resizeTimeMs,
          };
          return { garment, localIssue, resized };
        } catch {
          return null;
        }
      })
    );

    const newGarments = prepared
      .filter((p): p is NonNullable<typeof p> => p !== null)
      .map((p) => p.garment);

    if (newGarments.length === 0) return;

    onChangeGarments((prev) => [...prev, ...newGarments].slice(0, 10));

    // Analyze readable photos in parallel (never blocks UI or waits for background removal)
    for (const p of prepared) {
      if (!p || p.localIssue) continue;
      void analyzePhoto(
        p.garment.id,
        p.resized.dataUrl,
        p.resized.stats.meanLuminance,
        p.resized.stats.stdDev
      );
      if (autoCleanBg) {
        void handleOptionalCutout(p.garment);
      }
    }
  };

  const handleOptionalCutout = async (item: DetectedGarment) => {
    onChangeGarments((prev) =>
      prev.map((g) => (g.id === item.id ? { ...g, cutoutStatus: 'loading' } : g))
    );
    setBgProgressMap((prev) => ({ ...prev, [item.id]: 'Starting...' }));

    try {
      const cutoutUrl = await removeBackgroundOptional(
        item.imageDataUrl,
        (msg) => setBgProgressMap((prev) => ({ ...prev, [item.id]: msg }))
      );
      onChangeGarments((prev) =>
        prev.map((g) =>
          g.id === item.id
            ? { ...g, cutoutDataUrl: cutoutUrl, cutoutStatus: 'done' }
            : g
        )
      );
    } catch {
      onChangeGarments((prev) =>
        prev.map((g) =>
          g.id === item.id ? { ...g, cutoutStatus: 'failed' } : g
        )
      );
    } finally {
      setBgProgressMap((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    }
  };

  const updateItemField = (
    id: string,
    patch: Partial<DetectedGarment>
  ) => {
    onChangeGarments((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const nextType = patch.itemType ?? g.itemType;
        const { slot, culture } = deriveSlotAndCulture(nextType);
        const nextColor = patch.color ?? g.color;
        return {
          ...g,
          ...patch,
          itemType: nextType,
          slot,
          culture,
          shortName:
            patch.shortName ??
            (nextColor !== 'Unknown' ? `${nextColor} ${nextType}` : nextType),
          isClothing: true,
          isClear: true,
          confirmed: true,
        };
      })
    );
  };

  const usableGarments = garments.filter((g) => g.isClothing && g.isClear);
  const stillAnalyzing = garments.some(
    (g) => g.analysisStatus === 'analyzing' || g.analysisStatus === 'resizing'
  );
  const canSubmit = usableGarments.length >= 1 && !stillAnalyzing && !loadingOutfits;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium text-ink">
            Upload your clothes
          </h2>
          <p className="mt-1 text-base text-muted">
            Photos are resized quickly for faster upload. Check the details below
            and fix anything before getting outfits.
          </p>
        </div>

        <ToggleSquash
          checked={autoCleanBg}
          onChange={setAutoCleanBg}
          label="Auto-clean background"
          ariaLabel="Auto-clean photo backgrounds after upload"
        />
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files) void handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-surface px-6 py-10 text-center transition-colors hover:border-accent"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            if (e.target.files) void handleFiles(e.target.files);
            e.target.value = '';
          }}
          className="hidden"
        />
        <Upload className="h-7 w-7 text-accent" />
        <p className="mt-3 text-base font-medium text-ink">
          Tap to take or pick photos
        </p>
        <p className="mt-1 text-sm text-muted">
          Indian or Western wear · {garments.length}/10 uploaded · One item per
          photo works best
        </p>
      </div>

      {garments.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent/25 bg-blush/40 px-4 py-2.5 text-sm">
          <p className="text-ink">
            Saved on this device ({garments.length} item
            {garments.length === 1 ? '' : 's'}) — try different occasions
            anytime.
          </p>
          {onClearCloset && (
            <button
              type="button"
              onClick={onClearCloset}
              className="text-xs font-medium text-accent underline underline-offset-2 hover:text-accentDark"
            >
              Clear closet
            </button>
          )}
        </div>
      )}

      {globalNotice && (
        <div className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
          {globalNotice}
        </div>
      )}

      {/* Uploaded Items List */}
      {garments.length > 0 && (
        <div className="space-y-4">
          {garments.map((item) => {
            const isUnclear =
              item.analysisStatus === 'unclear' || !item.isClothing || !item.isClear;
            const isBusy = item.analysisStatus === 'analyzing';
            const isError = item.analysisStatus === 'error';
            const displaySrc = item.cutoutDataUrl || item.imageDataUrl;
            const kb = item.stats ? Math.round(item.stats.byteSize / 1024) : null;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-surface p-4 ${
                  isUnclear || isError ? 'border-amber-400' : 'border-line'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  {/* Photo Thumbnail */}
                  <div className="flex flex-col items-center gap-2 sm:w-36 sm:flex-shrink-0">
                    <div className="relative flex aspect-square w-36 items-center justify-center overflow-hidden rounded-xl border border-line bg-cream p-1.5">
                      <img
                        src={displaySrc}
                        alt={item.shortName}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    {/* Optional non-blocking background clean */}
                    {item.cutoutStatus === 'loading' ? (
                      <p className="text-center text-xs text-muted">
                        {bgProgressMap[item.id] || 'Cleaning...'}
                      </p>
                    ) : item.cutoutStatus === 'done' ? (
                      <button
                        type="button"
                        onClick={() =>
                          onChangeGarments((prev) =>
                            prev.map((g) =>
                              g.id === item.id
                                ? { ...g, cutoutDataUrl: undefined, cutoutStatus: 'idle' }
                                : g
                            )
                          )
                        }
                        className="text-xs text-muted underline hover:text-ink"
                      >
                        Use original photo
                      </button>
                    ) : (
                      !isUnclear && (
                        <button
                          type="button"
                          onClick={() => void handleOptionalCutout(item)}
                          className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent"
                        >
                          <Scissors className="h-3.5 w-3.5" />
                          <span>Clean background (optional)</span>
                        </button>
                      )
                    )}
                    {item.cutoutStatus === 'failed' && (
                      <p className="text-center text-xs text-muted">
                        Skipped background clean
                      </p>
                    )}

                    {kb !== null && (
                      <span className="text-[11px] text-muted">
                        {item.stats?.width}×{item.stats?.height} · {kb} KB
                        {item.analysisTimeMs ? ` · ${(item.analysisTimeMs / 1000).toFixed(1)}s` : ''}
                      </span>
                    )}
                  </div>

                  {/* Details / Status */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {isBusy && (
                          <div className="space-y-2">
                            <p className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span>Reading item from photo...</span>
                            </p>
                            <div className="grid grid-cols-3 gap-2 pt-1">
                              <div className="editorial-shimmer h-8 rounded-lg" />
                              <div className="editorial-shimmer h-8 rounded-lg" />
                              <div className="editorial-shimmer h-8 rounded-lg" />
                            </div>
                          </div>
                        )}
                        {isUnclear && (
                          <div className="flex items-start gap-2 text-sm text-amber-900">
                            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-700" />
                            <p>{item.clarityMessage}</p>
                          </div>
                        )}
                        {isError && (
                          <div className="flex flex-wrap items-center gap-3 text-sm text-red-800">
                            <span>{item.analysisError}</span>
                            <button
                              type="button"
                              onClick={() =>
                                void analyzePhoto(
                                  item.id,
                                  item.imageDataUrl,
                                  item.stats?.meanLuminance,
                                  item.stats?.stdDev
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-red-300 px-3 py-1 text-xs font-medium text-red-800 hover:bg-red-50"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Retry</span>
                            </button>
                          </div>
                        )}
                        {item.analysisStatus === 'ready' && (
                          <p className="text-sm font-medium text-ink">
                            Detected: {item.shortName}{' '}
                            <span className="font-normal text-muted">
                              (change below if needed)
                            </span>
                          </p>
                        )}
                        {item.analysisStatus === 'manual' && (
                          <p className="text-sm font-medium text-ink">
                            Pick details for this photo:
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        aria-label="Remove photo"
                        onClick={() =>
                          onChangeGarments((prev) =>
                            prev.filter((g) => g.id !== item.id)
                          )
                        }
                        className="rounded-lg p-1.5 text-muted hover:bg-cream hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Editable Fields (always visible when not busy and not flagged as unclear) */}
                    {!isBusy && !isUnclear && (
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                        <div>
                          <label className="block text-xs text-muted">Type</label>
                          <select
                            value={item.itemType}
                            onChange={(e) =>
                              updateItemField(item.id, {
                                itemType: e.target.value as GarmentItemType,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                          >
                            <optgroup label="Western Wear">
                              {WESTERN_ITEM_TYPES.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="Indian Wear">
                              {INDIAN_ITEM_TYPES.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-muted">Colour</label>
                          <input
                            type="text"
                            list="common-colours"
                            value={item.color}
                            onChange={(e) =>
                              updateItemField(item.id, { color: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-line bg-cream px-2.5 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs text-muted">Pattern</label>
                          <select
                            value={item.pattern}
                            onChange={(e) =>
                              updateItemField(item.id, {
                                pattern: e.target.value as GarmentPattern,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                          >
                            {PATTERN_OPTIONS.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-muted">Fabric</label>
                          <input
                            type="text"
                            value={item.fabric}
                            onChange={(e) =>
                              updateItemField(item.id, { fabric: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-line bg-cream px-2.5 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs text-muted">
                            Formality
                          </label>
                          <select
                            value={item.formality}
                            onChange={(e) =>
                              updateItemField(item.id, {
                                formality: e.target.value as FormalityLevel,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                          >
                            {FORMALITY_OPTIONS.map((f) => (
                              <option key={f} value={f}>
                                {f}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Let user manually override an unclear warning only if they wish */}
                    {isUnclear && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-white hover:bg-accentDark"
                        >
                          Upload a clearer photo
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateItemField(item.id, { analysisStatus: 'manual' })
                          }
                          className="rounded-full border border-line px-4 py-1.5 text-xs text-muted hover:text-ink"
                        >
                          Enter details myself
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <datalist id="common-colours">
            {COMMON_COLORS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium text-ink hover:border-accent"
        >
          Back
        </button>

        <ButtonToProgress
          type="button"
          disabled={!canSubmit}
          status={loadingOutfits || stillAnalyzing ? 'loading' : 'idle'}
          idleLabel="Get Outfits"
          loadingLabel={loadingOutfits ? 'Building outfits' : 'Reading photos'}
          onClick={onGetOutfits}
        />
      </div>
    </div>
  );
}
