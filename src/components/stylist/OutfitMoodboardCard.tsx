'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Check, MapPin, Sparkles } from 'lucide-react';
import { BodyType, CuratedLook, UploadedGarment } from '@/types';
import { SILHOUETTE_BLUEPRINTS } from '@/lib/silhouettes';
import { MagneticButton } from '@/components/motion/MagneticButton';

interface OutfitMoodboardCardProps {
  look: CuratedLook;
  lookNumber: number;
  bodyType: BodyType;
  garments: UploadedGarment[];
}

export function OutfitMoodboardCard({
  look,
  lookNumber,
  bodyType,
  garments,
}: OutfitMoodboardCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState<number>(0);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 5);
    rotateX.set(-py * 5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const blueprint = SILHOUETTE_BLUEPRINTS[bodyType];
  const includedGarments = look.garmentIndices
    .map((idx) => ({ idx, garment: garments[idx] }))
    .filter((pair) => Boolean(pair.garment));

  const activeHotspot =
    look.hotspots[activeHotspotIdx] ?? look.hotspots[0] ?? null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: lookNumber * 0.12 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="overflow-hidden rounded-2xl border border-dusty bg-blush shadow-sm"
      >
        {/* Top Editorial Look Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dusty bg-blushSoft px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xl text-wine">
              LOOK 0{lookNumber}
            </span>
            <span className="h-3 w-px bg-rose/50" />
            <span className="text-[10px] uppercase tracking-[0.24em] text-burgundy">
              {look.mood}
            </span>
          </div>
          <span className="rounded-full border border-dusty bg-blush px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-wine">
            {blueprint.name} Tailored
          </span>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
          {/* Left: Flat-Lay Collage Moodboard + Interactive Hotspot Pins */}
          <div className="md:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-dusty bg-blushSoft p-5">
              <div className="grid grid-cols-2 gap-4">
                {includedGarments.map(({ idx, garment }, pos) => {
                  const hotspotIndex = look.hotspots.findIndex(
                    (h) => h.garmentIndex === idx
                  );
                  const resolvedSpotIdx = hotspotIndex >= 0 ? hotspotIndex : pos;
                  const isSpotActive = activeHotspotIdx === resolvedSpotIdx;

                  return (
                    <motion.div
                      key={`${look.id}-${garment.id}-${pos}`}
                      initial={{ opacity: 0, scale: 0.94, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: 0.15 + pos * 0.1, duration: 0.45 }}
                      onClick={() => setActiveHotspotIdx(resolvedSpotIdx)}
                      className={`group relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border bg-blush p-3 transition-colors ${
                        isSpotActive
                          ? 'border-burgundy shadow-sm'
                          : 'border-dusty hover:border-rose'
                      }`}
                    >
                      <img
                        src={garment.imageDataUrl}
                        alt={garment.label}
                        className="max-h-full max-w-full object-contain mix-blend-multiply"
                      />
                      {/* Interactive Hotspot Pin */}
                      <button
                        type="button"
                        aria-label={`Inspect styling note for ${garment.label}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspotIdx(resolvedSpotIdx);
                        }}
                        className={`absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold transition-transform group-hover:scale-110 ${
                          isSpotActive
                            ? 'bg-burgundy text-blush ring-4 ring-burgundy/20'
                            : 'bg-wine text-blush'
                        }`}
                      >
                        {pos + 1}
                      </button>
                      <span className="mt-1.5 line-clamp-1 text-[10px] uppercase tracking-[0.14em] text-rose">
                        {garment.category}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Active Hotspot Note Strip */}
              {activeHotspot && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-dusty bg-blush p-3.5 text-xs text-wine/80">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-burgundy" />
                  <div>
                    <span className="font-medium uppercase tracking-[0.16em] text-burgundy">
                      Hotspot 0{activeHotspotIdx + 1}:{' '}
                    </span>
                    <span>{activeHotspot.note}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Rationale, Pro Tweaks, and Complete The Look Affiliate Cards */}
          <div className="flex flex-col justify-between space-y-6 md:col-span-6">
            <div>
              <h3 className="font-serif text-3xl font-light text-wine">
                {look.title}
              </h3>

              {/* Why This Flatters Your Body Type */}
              <div className="mt-4 border-l-2 border-burgundy pl-4">
                <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                  <Sparkles className="h-3 w-3" />
                  <span>Why This Flatters Your {blueprint.name} Frame</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-wine/85">
                  {look.whyItFlatters}
                </p>
              </div>

              {/* Image Consultant's Styling Tweaks */}
              <div className="mt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                  Image Consultant’s Styling Tweaks
                </p>
                <ul className="mt-2.5 space-y-2">
                  {look.proStylingTweaks.map((tweak) => (
                    <li
                      key={tweak}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-wine/80"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-burgundy" />
                      <span>{tweak}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Complete The Look — Shop Regina's Edit */}
            <div className="border-t border-dusty pt-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-wine">
                Complete The Look · Shop Regina’s Edit
              </p>

              <div className="mt-3 space-y-3">
                {look.recommendations.map((rec, rIdx) => {
                  const href = rec.isFallbackSearch
                    ? rec.trackedUrl
                    : `${rec.trackedUrl}?source=ai_stylist&look=${encodeURIComponent(
                        look.title
                      )}`;

                  return (
                    <div
                      key={`${look.id}-rec-${rIdx}`}
                      className="flex flex-col gap-3 rounded-xl border border-dusty bg-blushSoft p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3.5">
                        <img
                          src={rec.imageUrl}
                          alt={rec.title}
                          className="h-16 w-14 flex-shrink-0 rounded-lg border border-dusty bg-blush object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-rose">
                            <span>{rec.brand}</span>
                            <span>·</span>
                            <span className="font-medium text-burgundy">
                              {rec.priceDisplay}
                            </span>
                          </div>
                          <p className="truncate font-serif text-lg text-wine">
                            {rec.title}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-[11px] text-wine/75">
                            {rec.stylingNote}
                          </p>
                        </div>
                      </div>

                      <MagneticButton strength={0.18} className="flex-shrink-0">
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-burgundy px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-blush transition-colors hover:bg-wine sm:w-auto"
                        >
                          <span>Shop Pick</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </MagneticButton>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
