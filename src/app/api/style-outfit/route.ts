import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  getActiveProducts,
  incrementProductImpressions,
  recordStylistSession,
} from '@/lib/db';
import { generateClosetOutfits } from '@/lib/stylist-engine';
import {
  ALL_BODY_SHAPE_IDS,
  ALL_ITEM_TYPES,
  deriveSlotAndCulture,
  FORMALITY_OPTIONS,
  PATTERN_OPTIONS,
} from '@/lib/body-shapes';
import {
  AffiliateProduct,
  BodyShape,
  ColourUndertone,
  DetectedGarment,
  FormalityLevel,
  GarmentItemType,
  GarmentPattern,
  OccasionType,
  ProductCategory,
  StyleGender,
} from '@/types';

export const maxDuration = 60;

const styleRequestSchema = z.object({
  gender: z.enum(['women', 'men']).optional(),
  undertone: z.enum(['warm', 'cool', 'neutral']).optional(),
  bodyShape: z.enum(ALL_BODY_SHAPE_IDS),
  occasion: z.enum([
    'Office / Work',
    'Casual / Everyday',
    'Dinner / Evening',
    'Wedding / Festive',
    'Formal Event',
  ]),
  garments: z
    .array(
      z.object({
        id: z.string().min(1),
        imageDataUrl: z.string().min(1),
        shortName: z.string().min(1).max(120),
        itemType: z.enum(ALL_ITEM_TYPES as [string, ...string[]]),
        color: z.string().min(1).max(60),
        pattern: z.enum(PATTERN_OPTIONS as [string, ...string[]]),
        fabric: z.string().min(1).max(60),
        formality: z.enum(FORMALITY_OPTIONS as [string, ...string[]]),
        isClothing: z.boolean().default(true),
        isClear: z.boolean().default(true),
      })
    )
    .min(1, 'Please upload at least one clear item.')
    .max(10, 'Maximum 10 items per session.'),
});

function mapOccasionToAestheticTags(occasion: OccasionType): string[] {
  switch (occasion) {
    case 'Office / Work':
    case 'Formal Event':
      return ['Executive Power Dressing', 'Old Money Minimalist'];
    case 'Wedding / Festive':
      return ['Indo-Western Fusion', 'Evening & Occasion'];
    case 'Dinner / Evening':
      return ['Evening & Occasion', 'Contemporary Chic'];
    case 'Casual / Everyday':
    default:
      return ['Old Money Minimalist', 'Contemporary Chic'];
  }
}

function pickAffiliatePicks(params: {
  activeProducts: AffiliateProduct[];
  bodyShape: BodyShape;
  occasion: OccasionType;
  outfitGarments: DetectedGarment[];
  alreadyUsedIds: Set<string>;
}): AffiliateProduct[] {
  const { activeProducts, bodyShape, occasion, outfitGarments, alreadyUsedIds } =
    params;
  if (activeProducts.length === 0) return [];

  const targetTags = mapOccasionToAestheticTags(occasion);
  const presentSlots = new Set(outfitGarments.map((g) => g.slot));

  const missingCategories = new Set<ProductCategory>();
  if (!presentSlots.has('outerwear')) missingCategories.add('Outerwear');
  if (!presentSlots.has('footwear')) missingCategories.add('Footwear');
  if (!presentSlots.has('accessory')) {
    missingCategories.add('Jewelry');
    missingCategories.add('Bag');
  }
  if (!presentSlots.has('top') && !presentSlots.has('full_outfit')) {
    missingCategories.add('Top');
  }
  if (!presentSlots.has('bottom') && !presentSlots.has('full_outfit')) {
    missingCategories.add('Bottom');
  }

  const scored = activeProducts
    .map((p) => {
      let score = 0;
      if (p.bodyTypes.includes(bodyShape)) score += 4;
      if (missingCategories.has(p.category)) score += 3;
      if (p.aestheticTags.some((t) => targetTags.includes(t))) score += 2;
      if (!alreadyUsedIds.has(p.id)) score += 2;
      return { product: p, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.product.createdAt.localeCompare(a.product.createdAt) ||
        b.product.clicks - a.product.clicks
    );

  const picked: AffiliateProduct[] = [];
  const usedCats = new Set<ProductCategory>();

  for (const row of scored) {
    if (picked.length >= 3) break;
    if (usedCats.has(row.product.category)) continue;
    picked.push(row.product);
    usedCats.add(row.product.category);
    alreadyUsedIds.add(row.product.id);
  }

  if (picked.length < 3) {
    for (const row of scored) {
      if (picked.length >= 3) break;
      if (picked.some((p) => p.id === row.product.id)) continue;
      picked.push(row.product);
      alreadyUsedIds.add(row.product.id);
    }
  }

  return picked;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = styleRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Please check your uploaded items and try again.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { gender, undertone, bodyShape, occasion, garments } = parsed.data;

    const normalized: DetectedGarment[] = garments.map((g) => {
      const itemType = g.itemType as GarmentItemType;
      const { slot, culture } = deriveSlotAndCulture(itemType);
      return {
        id: g.id,
        imageDataUrl: g.imageDataUrl,
        shortName: g.shortName,
        itemType,
        slot,
        culture,
        color: g.color,
        pattern: g.pattern as GarmentPattern,
        fabric: g.fabric,
        formality: g.formality as FormalityLevel,
        isClothing: g.isClothing,
        isClear: g.isClear,
        analysisStatus: 'ready',
        confirmed: true,
      };
    });

    const result = await generateClosetOutfits({
      gender: gender as StyleGender | undefined,
      undertone: undertone as ColourUndertone | undefined,
      bodyShape: bodyShape as BodyShape,
      occasion: occasion as OccasionType,
      garments: normalized,
    });

    // Attach matched affiliate picks from the Admin catalog to each outfit
    const activeProducts = getActiveProducts();
    const byId = new Map<string, DetectedGarment>();
    for (const g of normalized) byId.set(g.id, g);

    const usedAcrossOutfits = new Set<string>();
    const impressedIds: string[] = [];

    const enrichedOutfits = result.outfits.map((outfit) => {
      const outfitGarments = outfit.garmentIds
        .map((id) => byId.get(id))
        .filter((g): g is DetectedGarment => Boolean(g));
      const picks = pickAffiliatePicks({
        activeProducts,
        bodyShape: bodyShape as BodyShape,
        occasion: occasion as OccasionType,
        outfitGarments,
        alreadyUsedIds: usedAcrossOutfits,
      });
      for (const pick of picks) impressedIds.push(pick.id);
      return {
        ...outfit,
        affiliatePicks: picks,
      };
    });

    if (impressedIds.length > 0) {
      incrementProductImpressions(impressedIds);
    }

    const sessionId = recordStylistSession({
      bodyType: bodyShape as BodyShape,
      aesthetic: 'Contemporary Chic',
      occasion,
      garmentCategories: normalized.map((g) => g.itemType),
      garmentCount: normalized.length,
      aiMode: result.mode === 'gemini' ? 'gemini' : 'atelier_curated',
    });

    return NextResponse.json({
      sessionId,
      ...result,
      outfits: enrichedOutfits,
    });
  } catch (err) {
    console.error('[POST /api/style-outfit]', err);
    return NextResponse.json(
      { error: 'Could not build outfits right now. Please try again.' },
      { status: 500 }
    );
  }
}
