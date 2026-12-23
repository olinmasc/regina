import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';
import { BODY_SHAPE_GUIDES, deriveSlotAndCulture } from './body-shapes';
import { UNDERTONE_GUIDES } from './colour-finder';
import {
  BodyShape,
  ColourUndertone,
  DetectedGarment,
  FormalityLevel,
  OccasionType,
  OutfitResult,
  StyleGender,
  StylistResultPayload,
} from '@/types';

const NEUTRAL_COLOR_WORDS = [
  'black',
  'white',
  'ivory',
  'cream',
  'beige',
  'tan',
  'camel',
  'grey',
  'gray',
  'navy',
  'brown',
  'taupe',
  'nude',
  'khaki',
  'charcoal',
  'gold',
  'silver',
];

function isNeutralColor(color: string): boolean {
  const lower = color.toLowerCase();
  return NEUTRAL_COLOR_WORDS.some((n) => lower.includes(n));
}

function colorsWorkWell(colors: string[]): { ok: boolean; score: number } {
  const cleaned = colors
    .map((c) => c.trim().toLowerCase())
    .filter((c) => c && c !== 'unknown');
  if (cleaned.length <= 1) return { ok: true, score: 2 };

  const uniqueNonNeutrals = Array.from(
    new Set(cleaned.filter((c) => !isNeutralColor(c)))
  );

  if (uniqueNonNeutrals.length === 0) return { ok: true, score: 4 }; // all neutrals
  if (uniqueNonNeutrals.length === 1) return { ok: true, score: 5 }; // neutral + 1 pop colour
  if (uniqueNonNeutrals.length === 2) {
    const [a, b] = uniqueNonNeutrals;
    if (a === b) return { ok: true, score: 4 };
    // Avoid jarring bright clashes unless classic pairs
    const classicPairs = [
      ['blue', 'pink'],
      ['blue', 'yellow'],
      ['blue', 'mustard'],
      ['green', 'pink'],
      ['green', 'yellow'],
      ['green', 'red'],
      ['maroon', 'pink'],
      ['maroon', 'green'],
      ['burgundy', 'pink'],
      ['red', 'pink'],
      ['purple', 'pink'],
      ['orange', 'pink'],
    ];
    const isClassic = classicPairs.some(
      ([x, y]) =>
        (a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x))
    );
    return { ok: true, score: isClassic ? 3 : 1 };
  }
  return { ok: false, score: -2 };
}

function occasionTargetFormalities(occasion: OccasionType): FormalityLevel[] {
  switch (occasion) {
    case 'Office / Work':
      return ['Work / Formal', 'Smart Casual'];
    case 'Casual / Everyday':
      return ['Casual', 'Smart Casual'];
    case 'Dinner / Evening':
      return ['Smart Casual', 'Festive / Evening', 'Work / Formal'];
    case 'Wedding / Festive':
      return ['Festive / Evening', 'Work / Formal'];
    case 'Formal Event':
      return ['Work / Formal', 'Festive / Evening'];
  }
}

function formalityRank(f: FormalityLevel): number {
  switch (f) {
    case 'Casual':
      return 0;
    case 'Smart Casual':
      return 1;
    case 'Work / Formal':
      return 2;
    case 'Festive / Evening':
      return 3;
  }
}

function itemsCompatible(a: DetectedGarment, b: DetectedGarment): boolean {
  // Never mix sarees/lehengas/sherwanis with western jeans/t-shirts/trousers/blazers/shorts
  const strictIndian =
    a.itemType === 'Saree' ||
    a.itemType === 'Lehenga' ||
    a.itemType === 'Sherwani' ||
    b.itemType === 'Saree' ||
    b.itemType === 'Lehenga' ||
    b.itemType === 'Sherwani';
  if (strictIndian) {
    const westernConflict =
      (a.culture === 'western' && a.slot !== 'footwear' && a.slot !== 'accessory') ||
      (b.culture === 'western' && b.slot !== 'footwear' && b.slot !== 'accessory');
    if (westernConflict) return false;
  }

  // Never pair Shorts with Work / Formal or Festive / Evening items
  if (
    (a.itemType === 'Shorts' &&
      (b.formality === 'Work / Formal' ||
        b.formality === 'Festive / Evening' ||
        b.culture === 'indian')) ||
    (b.itemType === 'Shorts' &&
      (a.formality === 'Work / Formal' ||
        a.formality === 'Festive / Evening' ||
        a.culture === 'indian'))
  ) {
    return false;
  }

  // Never mix Blouse / Choli with jeans or trousers
  if (
    (a.itemType === 'Blouse / Choli' && b.slot === 'bottom' && b.culture === 'western') ||
    (b.itemType === 'Blouse / Choli' && a.slot === 'bottom' && a.culture === 'western')
  ) {
    return false;
  }

  // Avoid formality gap >= 2 for T-Shirts, Jeans, or Festive / Formal mismatches
  const diff = Math.abs(formalityRank(a.formality) - formalityRank(b.formality));
  if (diff >= 3) return false;
  if (
    diff >= 2 &&
    (a.itemType === 'T-Shirt' ||
      b.itemType === 'T-Shirt' ||
      a.pattern === 'Printed' ||
      b.pattern === 'Printed' ||
      a.formality === 'Festive / Evening' ||
      b.formality === 'Festive / Evening')
  ) {
    return false;
  }

  return true;
}

export function checkWardrobeCompleteness(
  garments: DetectedGarment[],
  occasion: OccasionType,
  gender: StyleGender = 'women'
): {
  enoughClothes: boolean;
  missingMessage?: string;
  missingItems: string[];
} {
  const usable = garments.filter((g) => g.isClothing && g.isClear);
  const fullExample =
    gender === 'men' ? 'a suit or sherwani' : 'a dress, saree, or lehenga';

  if (usable.length === 0) {
    return {
      enoughClothes: false,
      missingItems: ['Clear photos of clothes'],
      missingMessage: `Please upload clear photos of at least one top and one bottom, or one full outfit like ${fullExample}.`,
    };
  }

  const tops = usable.filter((g) => g.slot === 'top');
  const bottoms = usable.filter((g) => g.slot === 'bottom');
  const fullOutfits = usable.filter((g) => g.slot === 'full_outfit');

  // Check if at least one full outfit or compatible top+bottom pair exists
  const hasFull = fullOutfits.length > 0;
  let hasPair = false;
  for (const t of tops) {
    for (const b of bottoms) {
      if (itemsCompatible(t, b)) {
        hasPair = true;
        break;
      }
    }
    if (hasPair) break;
  }

  if (hasFull || hasPair) {
    return { enoughClothes: true, missingItems: [] };
  }

  if (tops.length > 0 && bottoms.length === 0) {
    const hasKurta = tops.some((t) => t.itemType === 'Kurta');
    const missingItems = hasKurta
      ? [
          gender === 'men'
            ? 'Pyjama / Dhoti, churidar, or trousers'
            : 'Salwar / Churidar, palazzo, or trousers',
        ]
      : [
          gender === 'men'
            ? 'Trousers, chinos, jeans, or a pyjama (or a suit / sherwani)'
            : 'Trousers, jeans, or a skirt (or a full dress / saree)',
        ];
    return {
      enoughClothes: false,
      missingItems,
      missingMessage:
        occasion === 'Wedding / Festive'
          ? gender === 'men'
            ? 'You only uploaded tops. Add a matching bottom (like pyjama, dhoti, churidar, or trousers) or a full outfit (sherwani or suit) to make a complete look.'
            : 'You only uploaded tops. Add a matching bottom (like salwar, churidar, or skirt) or a full outfit (saree, lehenga, or dress) to make a complete look.'
          : gender === 'men'
            ? 'You only uploaded tops. Add at least one bottom (trousers, jeans, chinos, or pyjama) or a full outfit (suit or sherwani) so we can build a complete outfit.'
            : 'You only uploaded tops. Add at least one bottom (trousers, jeans, skirt, or salwar) or a full outfit (dress, saree, or lehenga) so we can build a complete outfit.',
    };
  }

  if (bottoms.length > 0 && tops.length === 0) {
    return {
      enoughClothes: false,
      missingItems: ['At least one shirt, polo, t-shirt, or kurta'],
      missingMessage:
        'You only uploaded bottoms. Add at least one top, shirt, or kurta so we can build a complete outfit.',
    };
  }

  if (tops.length > 0 && bottoms.length > 0 && !hasPair) {
    return {
      enoughClothes: false,
      missingItems: ['Matching top or bottom with similar formality'],
      missingMessage:
        'The tops and bottoms you uploaded do not match well together (for example, festive Indian wear paired with casual western wear). Add a matching top or bottom to build a complete outfit.',
    };
  }

  return {
    enoughClothes: false,
    missingItems: [`A top and bottom, or a full outfit (${fullExample})`],
    missingMessage: `Add a top and bottom—or one full outfit like ${fullExample}—so we can put together a complete outfit.`,
  };
}

function buildPositiveReason(
  bodyShape: BodyShape,
  occasion: OccasionType,
  items: DetectedGarment[]
): string {
  const guide = BODY_SHAPE_GUIDES[bodyShape];
  const hasIndian = items.some((i) => i.culture === 'indian');
  const mainTip = hasIndian ? guide.indianWearTips[0] : guide.fitTips[0];
  return `Suits your ${guide.name} body shape for ${occasion.toLowerCase()}. ${mainTip}`;
}

function buildDeterministicOutfits(
  bodyShape: BodyShape,
  occasion: OccasionType,
  garments: DetectedGarment[],
  gender: StyleGender
): OutfitResult[] {
  const usable = garments.filter((g) => g.isClothing && g.isClear);
  const targets = occasionTargetFormalities(occasion);

  const tops = usable.filter((g) => g.slot === 'top');
  const bottoms = usable.filter((g) => g.slot === 'bottom');
  const fullOutfits = usable.filter((g) => g.slot === 'full_outfit');
  const outerwear = usable.filter((g) => g.slot === 'outerwear');
  const dupattas = usable.filter((g) => g.slot === 'dupatta');
  const shoes = usable.filter((g) => g.slot === 'footwear');
  const accessories = usable.filter((g) => g.slot === 'accessory');

  interface Candidate {
    items: DetectedGarment[];
    score: number;
    coreKey: string;
  }

  const candidates: Candidate[] = [];

  // Full outfits (Saree, Lehenga, Dress)
  for (const full of fullOutfits) {
    const combo: DetectedGarment[] = [full];
    let score = targets.includes(full.formality) ? 6 : 2;

    if (full.itemType === 'Saree' || full.itemType === 'Lehenga') {
      const blouse = tops.find((t) => t.itemType === 'Blouse / Choli' && itemsCompatible(full, t));
      if (blouse) {
        combo.push(blouse);
        score += 3;
      }
      const dup = dupattas.find((d) => itemsCompatible(full, d));
      if (dup && full.itemType === 'Lehenga') {
        combo.push(dup);
        score += 2;
      }
    } else {
      const layer = outerwear.find((o) => itemsCompatible(full, o) && o.culture !== 'indian');
      if (layer && occasion !== 'Casual / Everyday') {
        combo.push(layer);
        score += 2;
      }
    }

    const shoe = shoes.find((s) => itemsCompatible(full, s));
    if (shoe) combo.push(shoe);
    const acc = accessories.find((a) => itemsCompatible(full, a));
    if (acc) combo.push(acc);

    const colCheck = colorsWorkWell(combo.map((c) => c.color));
    score += colCheck.score;
    candidates.push({ items: combo, score, coreKey: full.id });
  }

  // Top + Bottom pairings
  for (const top of tops) {
    if (top.itemType === 'Blouse / Choli') continue; // reserved for saree/lehenga
    for (const bottom of bottoms) {
      if (!itemsCompatible(top, bottom)) continue;

      const combo: DetectedGarment[] = [top, bottom];
      let score = 0;
      if (targets.includes(top.formality)) score += 3;
      if (targets.includes(bottom.formality)) score += 3;
      if (top.culture === bottom.culture || top.culture === 'neutral' || bottom.culture === 'neutral') {
        score += 2;
      }

      // Optional matching dupatta / ethnic jacket / Nehru jacket for Indian kurta
      if (top.itemType === 'Kurta') {
        if (gender !== 'men') {
          const dup = dupattas.find((d) => itemsCompatible(top, d));
          if (dup) {
            combo.push(dup);
            score += 2;
          }
        }
        const ethnicJacket = outerwear.find(
          (o) =>
            (o.itemType === 'Ethnic Jacket' ||
              o.itemType === 'Nehru Jacket / Bandhgala') &&
            itemsCompatible(top, o)
        );
        if (ethnicJacket) {
          combo.push(ethnicJacket);
          score += 2;
        }
      } else {
        const jacket = outerwear.find((o) => o.itemType === 'Blazer / Jacket' && itemsCompatible(top, o) && itemsCompatible(bottom, o));
        if (jacket && (occasion === 'Office / Work' || occasion === 'Formal Event' || occasion === 'Dinner / Evening')) {
          combo.push(jacket);
          score += 2;
        }
      }

      const shoe = shoes.find((s) => itemsCompatible(top, s) && itemsCompatible(bottom, s));
      if (shoe) {
        combo.push(shoe);
        score += 1;
      }
      const acc = accessories.find((a) => itemsCompatible(top, a));
      if (acc) combo.push(acc);

      const colCheck = colorsWorkWell(combo.map((c) => c.color));
      score += colCheck.score;
      candidates.push({
        items: combo,
        score,
        coreKey: `${top.id}::${bottom.id}`,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  const selected: Candidate[] = [];
  const seenKeys = new Set<string>();
  for (const cand of candidates) {
    if (seenKeys.has(cand.coreKey)) continue;
    seenKeys.add(cand.coreKey);
    selected.push(cand);
    if (selected.length >= 3) break;
  }

  return selected.map((cand, idx) => {
    const hasShoes = cand.items.some((i) => i.slot === 'footwear');
    const hasBlouse = cand.items.some((i) => i.itemType === 'Blouse / Choli');
    const hasSareeOrLehenga = cand.items.some(
      (i) => i.itemType === 'Saree' || i.itemType === 'Lehenga'
    );
    const hasSherwani = cand.items.some((i) => i.itemType === 'Sherwani');
    const hasDupatta = cand.items.some((i) => i.slot === 'dupatta');
    const hasKurta = cand.items.some((i) => i.itemType === 'Kurta');
    const hasAccessory = cand.items.some((i) => i.slot === 'accessory');

    const notInCloset: string[] = [];
    if (hasSareeOrLehenga && !hasBlouse) {
      notInCloset.push('A fitted matching blouse (not in your closet)');
    }
    if (
      gender !== 'men' &&
      (hasKurta || cand.items.some((i) => i.itemType === 'Lehenga')) &&
      !hasDupatta
    ) {
      notInCloset.push('A light matching dupatta (not in your closet)');
    }
    if (!hasShoes) {
      notInCloset.push(
        gender === 'men'
          ? hasSherwani || hasKurta
            ? 'Simple leather mojaris or loafers (not in your closet)'
            : 'Clean leather shoes or minimal sneakers (not in your closet)'
          : hasSareeOrLehenga || hasKurta
            ? 'Simple neutral sandals or juttis (not in your closet)'
            : 'Comfortable neutral shoes or flats (not in your closet)'
      );
    }
    if (!hasAccessory && occasion !== 'Casual / Everyday') {
      notInCloset.push(
        gender === 'men'
          ? 'A simple watch or matching belt (not in your closet)'
          : 'Simple earrings or a small clutch bag (not in your closet)'
      );
    }

    const titleParts = cand.items
      .filter((i) => i.slot === 'full_outfit' || i.slot === 'top')
      .map((i) => i.shortName || `${i.color} ${i.itemType}`);

    return {
      id: `outfit-${idx + 1}-${crypto.randomUUID().slice(0, 6)}`,
      title: titleParts[0] || `Outfit ${idx + 1}`,
      garmentIds: cand.items.map((i) => i.id),
      reason: buildPositiveReason(bodyShape, occasion, cand.items),
      stylingTip: hasSareeOrLehenga
        ? 'Keep pleats neat and pair with light jewelry so the fabric stays the focus.'
        : hasSherwani || (gender === 'men' && hasKurta)
          ? 'Keep the fit neat at the shoulders and button the top collar or jacket cleanly.'
          : gender === 'men'
            ? 'Make sure the shoulder seams sit right at your shoulders and tuck shirts neatly for a sharp look.'
            : 'Tuck the front neatly or roll sleeves slightly for a relaxed, put-together look.',
      notInClosetSuggestions: notInCloset.slice(0, 2),
    };
  });
}

function parseImageForGemini(
  imageDataUrl: string
): { mimeType: string; data: string } | null {
  if (imageDataUrl.startsWith('data:image/')) {
    const m = imageDataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,(.+)$/i);
    if (!m) return null;
    return { mimeType: m[1] === 'image/jpg' ? 'image/jpeg' : m[1], data: m[2] };
  }
  if (imageDataUrl.startsWith('/images/')) {
    const abs = path.join(process.cwd(), 'public', imageDataUrl.replace(/^\//, ''));
    if (fs.existsSync(abs)) {
      const ext = path.extname(abs).toLowerCase();
      return {
        mimeType: ext === '.png' ? 'image/png' : 'image/jpeg',
        data: fs.readFileSync(abs).toString('base64'),
      };
    }
  }
  return null;
}

export async function generateClosetOutfits(params: {
  gender?: StyleGender;
  bodyShape: BodyShape;
  occasion: OccasionType;
  undertone?: ColourUndertone;
  garments: DetectedGarment[];
}): Promise<Omit<StylistResultPayload, 'sessionId'>> {
  const { bodyShape, occasion, undertone, garments } = params;
  const resolvedGender: StyleGender =
    params.gender ?? BODY_SHAPE_GUIDES[bodyShape].gender;
  const usable = garments
    .filter((g) => g.isClothing && g.isClear)
    .map((g) => {
      const derived = deriveSlotAndCulture(g.itemType);
      return {
        ...g,
        slot: g.slot || derived.slot,
        culture: g.culture || derived.culture,
      };
    });

  // Always check wearability / completeness first!
  const check = checkWardrobeCompleteness(usable, occasion, resolvedGender);
  if (!check.enoughClothes) {
    return {
      mode: process.env.GEMINI_API_KEY?.trim() ? 'gemini' : 'rule_based',
      enoughClothes: false,
      missingMessage: check.missingMessage,
      missingItems: check.missingItems,
      outfits: [],
    };
  }

  const ruleBasedOutfits = buildDeterministicOutfits(
    bodyShape,
    occasion,
    usable,
    resolvedGender
  );
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return {
      mode: 'rule_based',
      enoughClothes: true,
      outfits: ruleBasedOutfits,
      undertone,
      note:
        ruleBasedOutfits.length < 3
          ? `Found ${ruleBasedOutfits.length} complete outfit${ruleBasedOutfits.length === 1 ? '' : 's'} from your uploaded items. Upload more tops, bottoms, or full outfits for additional combinations.`
          : undefined,
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const shapeGuide = BODY_SHAPE_GUIDES[bodyShape];

    const parts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = [
      {
        text: `You are Regina Pinto, a friendly, practical personal stylist.
Create up to 3 complete, wearable outfits ONLY from the user's confirmed clothing items below.

User profile:
- Styling for: ${resolvedGender === 'men' ? "Men's wear" : "Women's wear"}
- Body shape: ${shapeGuide.name} (${shapeGuide.summary})
- Occasion: ${occasion}${
          undertone
            ? `\n- Skin undertone: ${UNDERTONE_GUIDES[undertone].label} (${UNDERTONE_GUIDES[undertone].bestNeutrals.join(', ')})`
            : ''
        }

Strict rules:
1. EVERY outfit MUST use ONLY valid garmentIds from the items provided below. NEVER invent items inside garmentIds.
2. EVERY outfit must be complete and wearable: either a full outfit (Saree, Lehenga, Dress, Suit / Tuxedo, Sherwani) OR a Top paired with a Bottom (plus optional outerwear, dupatta, shoes, bag, jewelry).
3. Respect Indian vs Western pairing (never pair a Saree/Lehenga/Sherwani with jeans, t-shirts, or shorts).
4. Match colours and formality to the occasion (${occasion}).
5. If fewer than 3 genuinely good complete outfits exist, return ONLY the good ones (1 or 2). Never force weak or mismatched looks.
6. Write ONE short, plain-English positive reason per outfit tailored to the user's body shape and occasion. NEVER make negative comments about the user's body. Avoid fashion jargon like "silhouette", "atelier", "architecture", or "curated".
7. Put any extra optional item ideas (like neutral sandals or a matching dupatta) ONLY in "notInClosetSuggestions" and always end each phrase with "(not in your closet)".

Confirmed items:`,
      },
    ];

    // Interleave each item's metadata immediately before its photo to prevent index drift
    for (const g of usable) {
      parts.push({
        text: `Item ID: "${g.id}" | Name: "${g.shortName}" | Type: ${g.itemType} | Slot: ${g.slot} | Colour: ${g.color} | Pattern: ${g.pattern} | Fabric: ${g.fabric} | Formality: ${g.formality}`,
      });
      const parsedImg = parseImageForGemini(g.imageDataUrl);
      if (parsedImg) {
        parts.push({ inlineData: parsedImg });
      }
    }

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      contents: [{ role: 'user', parts }],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            outfits: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  garmentIds: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  reason: { type: Type.STRING },
                  stylingTip: { type: Type.STRING },
                  notInClosetSuggestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: [
                  'title',
                  'garmentIds',
                  'reason',
                  'stylingTip',
                  'notInClosetSuggestions',
                ],
              },
            },
            note: { type: Type.STRING },
          },
          required: ['outfits'],
        },
      },
    });

    const rawText = response.text;
    if (!rawText) throw new Error('Empty response from AI');

    const parsedJson = JSON.parse(rawText) as {
      outfits: Array<{
        title: string;
        garmentIds: string[];
        reason: string;
        stylingTip: string;
        notInClosetSuggestions: string[];
      }>;
      note?: string;
    };

    const validIdMap = new Map<string, DetectedGarment>();
    for (const g of usable) validIdMap.set(g.id, g);

    // Server-side validation: keep only outfits with real uploaded IDs & complete wearability
    const validated: OutfitResult[] = [];
    for (let i = 0; i < (parsedJson.outfits || []).length; i++) {
      const o = parsedJson.outfits[i];
      const realIds = Array.from(
        new Set((o.garmentIds || []).filter((id) => validIdMap.has(id)))
      );
      const comboItems = realIds.map((id) => validIdMap.get(id)!);
      const isComplete =
        comboItems.some((c) => c.slot === 'full_outfit') ||
        (comboItems.some((c) => c.slot === 'top') &&
          comboItems.some((c) => c.slot === 'bottom'));
      if (!isComplete) continue;

      validated.push({
        id: `outfit-${i + 1}-${crypto.randomUUID().slice(0, 6)}`,
        title: o.title,
        garmentIds: realIds,
        reason: o.reason,
        stylingTip: o.stylingTip,
        notInClosetSuggestions: (o.notInClosetSuggestions || [])
          .slice(0, 2)
          .map((s) =>
            s.toLowerCase().includes('not in your closet')
              ? s
              : `${s} (not in your closet)`
          ),
      });
      if (validated.length >= 3) break;
    }

    if (validated.length === 0) {
      return {
        mode: 'rule_based',
        enoughClothes: ruleBasedOutfits.length > 0,
        outfits: ruleBasedOutfits,
        missingMessage:
          ruleBasedOutfits.length === 0 ? check.missingMessage : undefined,
        missingItems: ruleBasedOutfits.length === 0 ? check.missingItems : undefined,
      };
    }

    return {
      mode: 'gemini',
      enoughClothes: true,
      outfits: validated,
      undertone,
      note:
        parsedJson.note ||
        (validated.length < 3
          ? `Showing ${validated.length} complete outfit${validated.length === 1 ? '' : 's'} from what you uploaded.`
          : undefined),
    };
  } catch (err) {
    console.warn('[stylist-engine] Gemini call failed, using deterministic matcher:', err);
    return {
      mode: 'rule_based',
      enoughClothes: true,
      outfits: ruleBasedOutfits,
      undertone,
      note: 'Matched using your confirmed clothing details (AI service was temporarily unavailable).',
    };
  }
}
