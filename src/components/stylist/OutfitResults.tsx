'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  ExternalLink,
  RotateCcw,
  Share2,
  ShoppingBag,
} from 'lucide-react';
import {
  BodyShape,
  ColourUndertone,
  DetectedGarment,
  OccasionType,
  StyleGender,
  StylistResultPayload,
} from '@/types';
import { BODY_SHAPE_GUIDES } from '@/lib/body-shapes';
import { UNDERTONE_GUIDES } from '@/lib/colour-finder';
import {
  downloadOutfitCard,
  shareOutfitCard,
} from '@/lib/outfit-card-export';
import { useSavedItems } from '@/lib/use-saved-items';
import {
  HoldToConfirm,
  LiquidHeart,
  MagneticButton,
  ProgressiveImage,
  VelocityTilt,
} from '@/components/motion';
import { ReadMore } from '@/components/ui/ReadMore';

interface OutfitResultsProps {
  gender?: StyleGender;
  undertone?: ColourUndertone | null;
  bodyShape: BodyShape;
  occasion: OccasionType;
  garments: DetectedGarment[];
  result: StylistResultPayload;
  onEditClothes: () => void;
  onStartOver: () => void;
}

export function OutfitResults({
  gender,
  undertone,
  bodyShape,
  occasion,
  garments,
  result,
  onEditClothes,
  onStartOver,
}: OutfitResultsProps) {
  const shapeGuide = BODY_SHAPE_GUIDES[bodyShape];
  const shapeName = shapeGuide.name;
  const resolvedGender = gender ?? shapeGuide.gender;
  const activeTone = undertone ?? result.undertone ?? null;
  const toneLabel = activeTone ? UNDERTONE_GUIDES[activeTone].label : null;
  const subtitle = `${shapeName} (${resolvedGender === 'men' ? 'Men' : 'Women'})${
    toneLabel ? ` · ${toneLabel} palette` : ''
  } · ${occasion}`;

  const { isSaved, toggleSaved } = useSavedItems();
  const [exportStatus, setExportStatus] = useState<
    Record<string, 'busy' | 'saved' | 'shared'>
  >({});
  const garmentById = new Map<string, DetectedGarment>();
  for (const g of garments) garmentById.set(g.id, g);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium text-ink">
            {result.enoughClothes
              ? `${result.outfits.length} outfit${result.outfits.length === 1 ? '' : 's'} from your closet`
              : 'Need a few more clothes'}
          </h2>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onEditClothes}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:border-accent"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Add or edit clothes</span>
          </button>
          <HoldToConfirm
            label="Hold to Start Over"
            holdingLabel="Clearing..."
            confirmedLabel="Resetting"
            variant="outline"
            durationMs={750}
            onConfirm={onStartOver}
          />
        </div>
      </div>

      {result.note && (
        <div className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
          {result.note}
        </div>
      )}

      {/* Not enough clothes to make a complete wearable outfit */}
      {!result.enoughClothes && (
        <div className="rounded-2xl border border-amber-300 bg-surface p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-700" />
            <div>
              <p className="text-base font-medium text-ink">
                {result.missingMessage}
              </p>
              {result.missingItems && result.missingItems.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm text-muted">
                  {result.missingItems.map((m) => (
                    <li key={m}>• Add: {m}</li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={onEditClothes}
                className="mt-5 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white hover:bg-accentDark"
              >
                Upload missing item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wearable outfits using ONLY uploaded clothes */}
      {result.enoughClothes && (
        <div className="space-y-6">
          {result.outfits.map((outfit, idx) => {
            const items = outfit.garmentIds
              .map((id) => garmentById.get(id))
              .filter((g): g is DetectedGarment => Boolean(g));

            const saveKey = `outfit-${outfit.id}`;
            const liked = isSaved(saveKey);

            return (
              <VelocityTilt key={outfit.id} maxTilt={5}>
                <article className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-medium text-ink">
                      {idx + 1}. {outfit.title}
                    </h3>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs text-muted">
                        {items.length} uploaded item{items.length === 1 ? '' : 's'}
                      </span>
                      <LiquidHeart
                        liked={liked}
                        size="sm"
                        onToggle={() => toggleSaved(saveKey)}
                        ariaLabel={
                          liked ? 'Remove saved outfit' : 'Save outfit'
                        }
                      />
                    </div>
                  </div>

                {/* Only the user's own uploaded photos */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {items.map((item) => (
                    <div
                      key={`${outfit.id}-${item.id}`}
                      className="overflow-hidden rounded-xl border border-line bg-cream"
                    >
                      <div className="flex aspect-square items-center justify-center p-2">
                        <img
                          src={item.cutoutDataUrl || item.imageDataUrl}
                          alt={item.shortName}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <p className="border-t border-line bg-surface px-2.5 py-2 text-xs font-medium text-ink">
                        {item.shortName}
                      </p>
                    </div>
                  ))}
                </div>

                {/* One short plain-English reason */}
                <p className="mt-4 text-base leading-relaxed text-ink">
                  {outfit.reason}
                </p>

                {/* Save / Share Branded Outfit Card */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={exportStatus[outfit.id] === 'busy'}
                    onClick={async () => {
                      setExportStatus((prev) => ({ ...prev, [outfit.id]: 'busy' }));
                      try {
                        await downloadOutfitCard({
                          outfitTitle: outfit.title,
                          subtitle,
                          reason: outfit.reason,
                          stylingTip: outfit.stylingTip,
                          items,
                        });
                        setExportStatus((prev) => ({ ...prev, [outfit.id]: 'saved' }));
                        window.setTimeout(() => {
                          setExportStatus((prev) => {
                            const next = { ...prev };
                            delete next[outfit.id];
                            return next;
                          });
                        }, 2000);
                      } catch {
                        setExportStatus((prev) => {
                          const next = { ...prev };
                          delete next[outfit.id];
                          return next;
                        });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
                  >
                    {exportStatus[outfit.id] === 'saved' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Card saved</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" />
                        <span>Save Card</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={exportStatus[outfit.id] === 'busy'}
                    onClick={async () => {
                      setExportStatus((prev) => ({ ...prev, [outfit.id]: 'busy' }));
                      try {
                        const mode = await shareOutfitCard({
                          outfitTitle: outfit.title,
                          subtitle,
                          reason: outfit.reason,
                          stylingTip: outfit.stylingTip,
                          items,
                        });
                        setExportStatus((prev) => ({
                          ...prev,
                          [outfit.id]: mode === 'shared' ? 'shared' : 'saved',
                        }));
                        window.setTimeout(() => {
                          setExportStatus((prev) => {
                            const next = { ...prev };
                            delete next[outfit.id];
                            return next;
                          });
                        }, 2000);
                      } catch {
                        setExportStatus((prev) => {
                          const next = { ...prev };
                          delete next[outfit.id];
                          return next;
                        });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accentDark disabled:opacity-50"
                  >
                    {exportStatus[outfit.id] === 'shared' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Shared</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Share Outfit</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Complete the Look — Only real affiliate links posted by Admin */}
                {outfit.affiliatePicks && outfit.affiliatePicks.length > 0 && (
                  <div className="mt-5 rounded-xl border border-line bg-blush/35 p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent">
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Complete the Look</span>
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {outfit.affiliatePicks.map((pick) => (
                        <div
                          key={`${outfit.id}-pick-${pick.id}`}
                          className="flex gap-3 rounded-xl border border-line bg-surface p-3"
                        >
                          <ProgressiveImage
                            src={pick.imageUrl}
                            alt={pick.title}
                            loading="lazy"
                            wrapperClassName="h-24 w-20 flex-shrink-0 rounded-lg border border-line"
                            className="object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <p className="text-[11px] uppercase tracking-wider text-muted">
                              {pick.brand} · {pick.category}
                            </p>
                            <p className="truncate font-serif text-base font-medium text-ink">
                              {pick.title}
                            </p>
                            <p className="text-sm font-medium text-accent">
                              {pick.priceDisplay}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-xs text-muted">
                              {pick.stylingNote}
                            </p>
                            <div className="mt-auto pt-2">
                              <MagneticButton strength={0.2} innerStrength={0.1}>
                                <a
                                  href={`/api/track-click/${pick.id}?source=ai_stylist&look=${encodeURIComponent(outfit.title)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-accentDark"
                                >
                                  <span>Shop Now</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </MagneticButton>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <ReadMore openLabel="Read styling tip">
                  <p>
                    <strong className="text-ink">Tip:</strong> {outfit.stylingTip}
                  </p>
                </ReadMore>
                </article>
              </VelocityTilt>
            );
          })}
        </div>
      )}
    </div>
  );
}
