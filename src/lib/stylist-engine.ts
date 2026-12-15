import { GoogleGenAI, Type } from '@google/genai';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getActiveProducts } from './db';
import { SILHOUETTE_BLUEPRINTS } from './silhouettes';
import {
  AestheticVibe,
  AffiliateProduct,
  AffiliateRecommendation,
  BodyType,
  CuratedLook,
  OccasionType,
  UploadedGarment,
} from '@/types';

interface StyleRequestParams {
  bodyType: BodyType;
  aesthetic: AestheticVibe;
  occasion: OccasionType;
  garments: UploadedGarment[];
}

interface MissingPieceSuggestion {
  matchedProductId?: string;
  suggestedTitle: string;
  suggestedCategory: string;
  stylistReason: string;
}

function parseDataUrlOrPublicImage(
  imageDataUrl: string
): { mimeType: string; data: string } | null {
  if (imageDataUrl.startsWith('data:image/')) {
    const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) return null;
    return { mimeType: match[1], data: match[2] };
  }

  if (imageDataUrl.startsWith('/images/') || imageDataUrl.startsWith('/uploads/')) {
    const absPath = path.join(process.cwd(), 'public', imageDataUrl.replace(/^\//, ''));
    if (fs.existsSync(absPath)) {
      const ext = path.extname(absPath).toLowerCase();
      const mimeType =
        ext === '.png'
          ? 'image/png'
          : ext === '.webp'
            ? 'image/webp'
            : 'image/jpeg';
      const data = fs.readFileSync(absPath).toString('base64');
      return { mimeType, data };
    }
  }
  return null;
}

export function matchCatalogProducts(params: {
  suggestion: MissingPieceSuggestion;
  bodyType: BodyType;
  aesthetic: AestheticVibe;
  catalog: AffiliateProduct[];
  excludeProductIds: Set<string>;
}): AffiliateRecommendation {
  const { suggestion, bodyType, aesthetic, catalog, excludeProductIds } = params;

  // Exact ID match if Gemini selected a valid catalog ID
  if (suggestion.matchedProductId) {
    const exact = catalog.find(
      (p) => p.id === suggestion.matchedProductId && !excludeProductIds.has(p.id)
    );
    if (exact) {
      return {
        productId: exact.id,
        title: exact.title,
        brand: exact.brand,
        category: exact.category,
        priceDisplay: exact.priceDisplay,
        imageUrl: exact.imageUrl,
        stylingNote: suggestion.stylistReason || exact.stylingNote,
        trackedUrl: `/api/track-click/${exact.id}`,
        isFallbackSearch: false,
      };
    }
  }

  const targetCat = suggestion.suggestedCategory.toLowerCase();
  const titleWords = suggestion.suggestedTitle
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3);

  let bestProduct: AffiliateProduct | null = null;
  let bestScore = -1;

  for (const product of catalog) {
    if (excludeProductIds.has(product.id)) continue;
    let score = 0;
    if (product.category.toLowerCase() === targetCat) score += 5;
    if (product.bodyTypes.includes(bodyType)) score += 3;
    if (product.aestheticTags.includes(aesthetic)) score += 3;

    const hay = `${product.title} ${product.brand} ${product.stylingNote}`.toLowerCase();
    for (const word of titleWords) {
      if (hay.includes(word)) score += 2;
    }

    if (score > bestScore) {
      bestScore = score;
      bestProduct = product;
    }
  }

  if (bestProduct && bestScore >= 4) {
    return {
      productId: bestProduct.id,
      title: bestProduct.title,
      brand: bestProduct.brand,
      category: bestProduct.category,
      priceDisplay: bestProduct.priceDisplay,
      imageUrl: bestProduct.imageUrl,
      stylingNote: suggestion.stylistReason || bestProduct.stylingNote,
      trackedUrl: `/api/track-click/${bestProduct.id}`,
      isFallbackSearch: false,
    };
  }

  // Fallback to any remaining active product matching bodyType or aesthetic if catalog has items
  const secondary = catalog.find(
    (p) =>
      !excludeProductIds.has(p.id) &&
      (p.bodyTypes.includes(bodyType) || p.aestheticTags.includes(aesthetic))
  );
  if (secondary) {
    return {
      productId: secondary.id,
      title: secondary.title,
      brand: secondary.brand,
      category: secondary.category,
      priceDisplay: secondary.priceDisplay,
      imageUrl: secondary.imageUrl,
      stylingNote: suggestion.stylistReason || secondary.stylingNote,
      trackedUrl: `/api/track-click/${secondary.id}`,
      isFallbackSearch: false,
    };
  }

  // Graceful curated search fallback if catalog is empty/exhausted
  const query = encodeURIComponent(suggestion.suggestedTitle);
  return {
    productId: null,
    title: suggestion.suggestedTitle,
    brand: 'Curated Atelier Edit',
    category: suggestion.suggestedCategory,
    priceDisplay: 'Curated Search',
    imageUrl: '/images/prod-camel-blazer.jpg',
    stylingNote: suggestion.stylistReason,
    trackedUrl: `https://luxe.ajio.com/search/?text=${query}`,
    isFallbackSearch: true,
  };
}

function buildHotspotsForIndices(
  indices: number[],
  garments: UploadedGarment[]
): Array<{ garmentIndex: number; x: number; y: number; note: string }> {
  const anchors = [
    { x: 26, y: 30 },
    { x: 70, y: 32 },
    { x: 34, y: 68 },
    { x: 72, y: 70 },
  ];
  return indices.slice(0, 4).map((gIdx, pos) => {
    const garment = garments[gIdx];
    const anchor = anchors[pos % anchors.length];
    return {
      garmentIndex: gIdx,
      x: anchor.x,
      y: anchor.y,
      note: garment
        ? `${garment.label} (${garment.category}) — anchor piece for balanced silhouette line.`
        : 'Key wardrobe foundation piece.',
    };
  });
}

function generateAtelierFallbackLooks(
  params: StyleRequestParams,
  catalog: AffiliateProduct[]
): CuratedLook[] {
  const { bodyType, aesthetic, occasion, garments } = params;
  const blueprint = SILHOUETTE_BLUEPRINTS[bodyType];
  const n = garments.length;

  const byCategory = (cats: string[]) =>
    garments
      .map((g, idx) => ({ g, idx }))
      .filter(({ g }) => cats.includes(g.category))
      .map(({ idx }) => idx);

  const tops = byCategory(['Top', 'Dress']);
  const bottoms = byCategory(['Bottom']);
  const outerwear = byCategory(['Outerwear']);
  const footwear = byCategory(['Footwear', 'Bag', 'Jewelry', 'Accessory']);

  const pickSubset = (preferred: number[], minCount: number, offset: number): number[] => {
    const set = new Set<number>(preferred);
    for (let i = 0; i < n && set.size < Math.min(minCount, n); i++) {
      set.add((i + offset) % n);
    }
    return Array.from(set).slice(0, 4);
  };

  const look1Indices = pickSubset(
    [...outerwear.slice(0, 1), ...tops.slice(0, 1), ...bottoms.slice(0, 1), ...footwear.slice(0, 1)],
    Math.min(4, n),
    0
  );
  const look2Indices = pickSubset(
    [...tops.slice(-1), ...bottoms.slice(-1), ...footwear.slice(0, 1)],
    Math.min(3, n),
    1
  );
  const look3Indices = pickSubset(
    [...outerwear.slice(-1), ...bottoms.slice(0, 1), ...tops.slice(0, 1)],
    Math.min(3, n),
    2
  );

  const usedProductIds = new Set<string>();

  const buildRecs = (suggestions: MissingPieceSuggestion[]): AffiliateRecommendation[] =>
    suggestions.map((suggestion) => {
      const rec = matchCatalogProducts({
        suggestion,
        bodyType,
        aesthetic,
        catalog,
        excludeProductIds: usedProductIds,
      });
      if (rec.productId) usedProductIds.add(rec.productId);
      return rec;
    });

  const lookConfigs: Array<{
    title: string;
    mood: string;
    indices: number[];
    whyItFlatters: string;
    proStylingTweaks: string[];
    suggestions: MissingPieceSuggestion[];
  }> = [
    {
      title: `The ${aesthetic.split(' ')[0]} Column`,
      mood: `${occasion} · Architectural Poise`,
      indices: look1Indices,
      whyItFlatters: `For your ${blueprint.name} silhouette (${blueprint.editorialTitle}), this pairing creates an unbroken vertical line while honoring ${blueprint.idealNecklines[0].toLowerCase()} framing. ${blueprint.reginaRule}`,
      proStylingTweaks: [
        'Execute a crisp French tuck at the true waist to lengthen the leg line without adding midsection bulk.',
        'Push structured blazer sleeves to mid-forearm so the wrist bone remains visible—signaling effortless executive ease.',
        'Use deliberate tonal contrast near the face (blush ivory, dusty rose, or burgundy accents) to draw visual authority upward.',
      ],
      suggestions: [
        {
          matchedProductId: outerwear.length === 0 ? 'prod-camel-blazer' : 'prod-single-blazer',
          suggestedTitle: 'Double-Breasted Camel Wool Blazer',
          suggestedCategory: 'Outerwear',
          stylistReason: `Anchors your ${aesthetic} palette and introduces crisp geometry tailored to ${occasion}.`,
        },
        {
          matchedProductId: 'prod-slingback-heels',
          suggestedTitle: 'Pointed Leather Kitten Slingbacks',
          suggestedCategory: 'Footwear',
          stylistReason: `Extends the lower silhouette line with understated ${blueprint.name} proportion harmony.`,
        },
      ],
    },
    {
      title: 'Tonal Silk & Tailored Ease',
      mood: `${occasion} · Quiet Luxury`,
      indices: look2Indices,
      whyItFlatters: `Combining fluid texture against structured drape highlights your ${blueprint.name} strengths: ${blueprint.proportionsSummary.split('.')[0]}. Pairing ${blueprint.recommendedFabrics[0]} against clean tailoring delivers effortless authority.`,
      proStylingTweaks: [
        'Leave the collar open or style a soft drape at the neckline to frame the collarbone and project warmth with authority.',
        'Ground fluid lower hemlines with a sleek pointed-toe silhouette to anchor your stride.',
        'Limit wrist and ear hardware to one sculptural champagne gold accent so your presence stays intentional and uncluttered.',
      ],
      suggestions: [
        {
          matchedProductId: 'prod-gold-cuff',
          suggestedTitle: 'Brushed Champagne Sculptural Cuff',
          suggestedCategory: 'Jewelry',
          stylistReason: `Brings warm champagne luminosity to your wrists while keeping the neckline uncluttered.`,
        },
        {
          matchedProductId: bottoms.length < 2 ? 'prod-pleated-trousers' : 'prod-satin-midi',
          suggestedTitle: 'High-Waisted Charcoal Pleated Trousers',
          suggestedCategory: 'Bottom',
          stylistReason: `Introduces editorial drape calibrated for ${blueprint.idealHemlines[0].toLowerCase()}.`,
        },
      ],
    },
    {
      title: 'After-Hours Atelier Edit',
      mood: `${occasion} · Elevated Contrast`,
      indices: look3Indices,
      whyItFlatters: `Engineered around ${blueprint.tailoringCuts[0].toLowerCase()}, this third look transitions seamlessly into evening lighting while preserving clean waist-to-hip rhythm.`,
      proStylingTweaks: [
        'Drape your outer layer loosely over the shoulders on arrival for an immediate Vogue editorial silhouette.',
        'Define the waist subtly with a slim calfskin belt over knitwear or open blazer lapels.',
        'Use monochrome footwear to avoid visual breaks at the ankle.',
      ],
      suggestions: [
        {
          matchedProductId: 'prod-tailored-vest',
          suggestedTitle: 'Chalk White Tailored Linen Waistcoat',
          suggestedCategory: 'Top',
          stylistReason: `Sculpts crisp waist architecture to elevate existing closet separates for ${occasion}.`,
        },
        {
          matchedProductId: 'prod-silk-blouse',
          suggestedTitle: 'Champagne Draped Mulberry Silk Blouse',
          suggestedCategory: 'Top',
          stylistReason: `Adds luminous texture next to the skin and elevates dark tailored staples.`,
        },
      ],
    },
  ];

  return lookConfigs.map((cfg, idx) => ({
    id: `look-${idx + 1}-${crypto.randomUUID().slice(0, 6)}`,
    title: cfg.title,
    mood: cfg.mood,
    garmentIndices: cfg.indices,
    hotspots: buildHotspotsForIndices(cfg.indices, garments),
    whyItFlatters: cfg.whyItFlatters,
    proStylingTweaks: cfg.proStylingTweaks,
    recommendations: buildRecs(cfg.suggestions),
  }));
}

export async function generateStyledLooks(
  params: StyleRequestParams
): Promise<{ looks: CuratedLook[]; mode: 'gemini' | 'atelier_curated' }> {
  const catalog = getActiveProducts();
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return {
      looks: generateAtelierFallbackLooks(params, catalog),
      mode: 'atelier_curated',
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const blueprint = SILHOUETTE_BLUEPRINTS[params.bodyType];

    const catalogPromptSummary = catalog
      .map(
        (p) =>
          `- id="${p.id}" | brand="${p.brand}" | title="${p.title}" | category="${p.category}" | price="${p.priceDisplay}" | bodyTypes=[${p.bodyTypes.join(',')}] | aesthetics=[${p.aestheticTags.join(',')}]`
      )
      .join('\n');

    const garmentListSummary = params.garments
      .map((g, idx) => `Garment [${idx}]: "${g.label}" (category: ${g.category})`)
      .join('\n');

    const promptText = `You are Regina Pinto—certified Image Consultant, Executive Presence Coach, and Personal Stylist.
Analyze the client's uploaded wardrobe images and compose EXACTLY 3 distinct, cohesive luxury outfits tailored to:
- Body Architecture: ${blueprint.name} (${blueprint.editorialTitle}) — ${blueprint.proportionsSummary}
- Target Aesthetic: ${params.aesthetic}
- Occasion: ${params.occasion}

Client's Uploaded Garments (referenced by 0-based index):
${garmentListSummary}

Regina's Active Affiliate Catalog (ALWAYS prioritize matching 1-2 items per look from this catalog using exact "matchedProductId" when suitable):
${catalogPromptSummary}

Rules:
1. Each of the 3 looks MUST combine 2 to 4 garment indices from the client's uploaded garments (valid indices: 0 to ${params.garments.length - 1}).
2. Write "whyItFlatters" in Regina Pinto's authoritative Image Consultant voice explaining proportion balance specifically for ${blueprint.name}.
3. Provide 3 concise, actionable "proStylingTweaks" per look covering layering, tucking, color psychology, and accessory discipline.
4. Include 1 hotspot per included garment with normalized x,y coordinates (15 to 85) and a concise placement/styling note.
5. For "missingPieces", suggest 1-2 elevated capsule pieces that complete the look—referencing an exact catalog "matchedProductId" whenever one fits, and explaining why in "stylistReason".`;

    const parts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = [{ text: promptText }];

    for (const g of params.garments) {
      const parsed = parseDataUrlOrPublicImage(g.imageDataUrl);
      if (parsed) {
        parts.push({ inlineData: parsed });
      }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts }],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            looks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  mood: { type: Type.STRING },
                  garmentIndices: {
                    type: Type.ARRAY,
                    items: { type: Type.INTEGER },
                  },
                  hotspots: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        garmentIndex: { type: Type.INTEGER },
                        x: { type: Type.NUMBER },
                        y: { type: Type.NUMBER },
                        note: { type: Type.STRING },
                      },
                      required: ['garmentIndex', 'x', 'y', 'note'],
                    },
                  },
                  whyItFlatters: { type: Type.STRING },
                  proStylingTweaks: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  missingPieces: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        matchedProductId: { type: Type.STRING },
                        suggestedTitle: { type: Type.STRING },
                        suggestedCategory: { type: Type.STRING },
                        stylistReason: { type: Type.STRING },
                      },
                      required: [
                        'suggestedTitle',
                        'suggestedCategory',
                        'stylistReason',
                      ],
                    },
                  },
                },
                required: [
                  'title',
                  'mood',
                  'garmentIndices',
                  'hotspots',
                  'whyItFlatters',
                  'proStylingTweaks',
                  'missingPieces',
                ],
              },
            },
          },
          required: ['looks'],
        },
      },
    });

    const rawText = response.text;
    if (!rawText) {
      throw new Error('Empty Gemini response');
    }

    const parsedJson = JSON.parse(rawText) as {
      looks: Array<{
        title: string;
        mood: string;
        garmentIndices: number[];
        hotspots: Array<{
          garmentIndex: number;
          x: number;
          y: number;
          note: string;
        }>;
        whyItFlatters: string;
        proStylingTweaks: string[];
        missingPieces: MissingPieceSuggestion[];
      }>;
    };

    if (!Array.isArray(parsedJson.looks) || parsedJson.looks.length === 0) {
      throw new Error('Invalid looks array from Gemini');
    }

    const usedProductIds = new Set<string>();
    const looks: CuratedLook[] = parsedJson.looks.slice(0, 3).map((look, idx) => {
      const validIndices = Array.from(
        new Set(
          (look.garmentIndices || []).filter(
            (i) => Number.isInteger(i) && i >= 0 && i < params.garments.length
          )
        )
      );
      const finalIndices =
        validIndices.length > 0
          ? validIndices
          : params.garments.map((_, i) => i).slice(0, Math.min(3, params.garments.length));

      const hotspots =
        Array.isArray(look.hotspots) && look.hotspots.length > 0
          ? look.hotspots
              .filter(
                (h) =>
                  Number.isInteger(h.garmentIndex) &&
                  finalIndices.includes(h.garmentIndex)
              )
              .map((h) => ({
                garmentIndex: h.garmentIndex,
                x: Math.min(88, Math.max(12, h.x)),
                y: Math.min(88, Math.max(12, h.y)),
                note: h.note,
              }))
          : buildHotspotsForIndices(finalIndices, params.garments);

      const recs = (look.missingPieces || []).slice(0, 2).map((mp) => {
        const rec = matchCatalogProducts({
          suggestion: mp,
          bodyType: params.bodyType,
          aesthetic: params.aesthetic,
          catalog,
          excludeProductIds: usedProductIds,
        });
        if (rec.productId) usedProductIds.add(rec.productId);
        return rec;
      });

      return {
        id: `look-${idx + 1}-${crypto.randomUUID().slice(0, 6)}`,
        title: look.title,
        mood: look.mood,
        garmentIndices: finalIndices,
        hotspots:
          hotspots.length > 0
            ? hotspots
            : buildHotspotsForIndices(finalIndices, params.garments),
        whyItFlatters: look.whyItFlatters,
        proStylingTweaks: (look.proStylingTweaks || []).slice(0, 4),
        recommendations: recs,
      };
    });

    return { looks, mode: 'gemini' };
  } catch (err) {
    console.warn('[stylist-engine] Falling back to Atelier Curated mode:', err);
    return {
      looks: generateAtelierFallbackLooks(params, catalog),
      mode: 'atelier_curated',
    };
  }
}
