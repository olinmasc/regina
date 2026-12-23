import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, Type } from '@google/genai';
import { z } from 'zod';
import {
  ALL_ITEM_TYPES,
  deriveSlotAndCulture,
  FORMALITY_OPTIONS,
  PATTERN_OPTIONS,
} from '@/lib/body-shapes';
import {
  FormalityLevel,
  GarmentItemType,
  GarmentPattern,
} from '@/types';

export const maxDuration = 30;

const analyzeSchema = z.object({
  imageDataUrl: z.string().min(100),
  meanLuminance: z.number().optional(),
  stdDev: z.number().optional(),
});

function parseDataUrl(dataUrl: string): { mimeType: string; data: string } | null {
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,(.+)$/i);
  if (!match) return null;
  const rawMime = match[1].toLowerCase();
  return {
    mimeType: rawMime === 'image/jpg' ? 'image/jpeg' : rawMime,
    data: match[2],
  };
}

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const body = await req.json();
    const parsed = analyzeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please upload a valid image photo.' },
        { status: 400 }
      );
    }

    const { imageDataUrl, meanLuminance, stdDev } = parsed.data;

    // Fast server-side darkness / blank guard so we never guess on unreadable photos
    if (typeof meanLuminance === 'number' && meanLuminance < 28) {
      return NextResponse.json({
        aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
        isClothing: false,
        isClear: false,
        clarityMessage:
          'This photo is too dark to see clearly. Please upload a brighter photo.',
        analysisTimeMs: Date.now() - start,
      });
    }

    if (typeof stdDev === 'number' && stdDev < 7) {
      return NextResponse.json({
        aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
        isClothing: false,
        isClear: false,
        clarityMessage:
          'This photo looks blank or blurry. Please upload a clearer photo of one item.',
        analysisTimeMs: Date.now() - start,
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      // Never fake detection or guess from filenames when AI key is not set
      return NextResponse.json({
        aiConfigured: false,
        isClothing: true,
        isClear: true,
        needsManualReview: true,
        clarityMessage:
          'Automatic photo reading is not turned on yet. Please pick the item type, colour, pattern, fabric, and formality below.',
        analysisTimeMs: Date.now() - start,
      });
    }

    const imagePart = parseDataUrl(imageDataUrl);
    if (!imagePart) {
      return NextResponse.json(
        { error: 'Unsupported image format. Please use JPG, PNG, or WEBP.' },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `Inspect this photo carefully. Identify the single clothing item, footwear, bag, or accessory visible in the ACTUAL photo. Do NOT guess.

Rules:
1. If the photo is NOT clothing, footwear, a bag, or an accessory (for example: a mug, room, food, document, car, screenshot, pet, or landscape), set "isClothing": false and explain plainly in "clarityMessage".
2. If the photo is too dark, very blurry, heavily cropped, or shows multiple messy overlapping clothes where one main item cannot be clearly seen, set "isClear": false and ask the user for a clearer photo in "clarityMessage".
3. Support Indian wear accurately (both women's and men's): distinguish Saree, Kurta, Lehenga, Salwar / Churidar, Dupatta, Blouse / Choli, Ethnic Jacket, Sherwani, Nehru Jacket / Bandhgala, Pyjama / Dhoti.
4. Support Western wear accurately (both women's and men's): Shirt / Top, T-Shirt, Polo Shirt, Trousers / Pants, Jeans, Shorts, Skirt, Dress, Suit / Tuxedo, Blazer / Jacket, Sweater / Cardigan, Shoes, Bag, Jewelry / Accessory.
5. Report the main visible colour (plain English, e.g. "Navy", "Maroon", "Ivory", "Mustard"), pattern, likely fabric (say "Unknown" if you cannot tell), and formality ("Casual", "Smart Casual", "Work / Formal", or "Festive / Evening").
6. Write a short plain-English "shortName" (2 to 4 words, e.g. "Maroon Silk Saree" or "White Cotton Shirt").`,
            },
            { inlineData: imagePart },
          ],
        },
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isClothing: { type: Type.BOOLEAN },
            isClear: { type: Type.BOOLEAN },
            clarityMessage: { type: Type.STRING },
            itemType: { type: Type.STRING, enum: ALL_ITEM_TYPES },
            color: { type: Type.STRING },
            pattern: { type: Type.STRING, enum: PATTERN_OPTIONS },
            fabric: { type: Type.STRING },
            formality: { type: Type.STRING, enum: FORMALITY_OPTIONS },
            shortName: { type: Type.STRING },
          },
          required: [
            'isClothing',
            'isClear',
            'clarityMessage',
            'itemType',
            'color',
            'pattern',
            'fabric',
            'formality',
            'shortName',
          ],
        },
      },
    });

    const raw = response.text;
    if (!raw) {
      throw new Error('Empty vision response');
    }

    const detected = JSON.parse(raw) as {
      isClothing: boolean;
      isClear: boolean;
      clarityMessage: string;
      itemType: GarmentItemType;
      color: string;
      pattern: GarmentPattern;
      fabric: string;
      formality: FormalityLevel;
      shortName: string;
    };

    const { slot, culture } = deriveSlotAndCulture(detected.itemType);

    return NextResponse.json({
      aiConfigured: true,
      isClothing: detected.isClothing,
      isClear: detected.isClear,
      clarityMessage: detected.clarityMessage || '',
      itemType: detected.itemType,
      slot,
      culture,
      color: detected.color || 'Unknown',
      pattern: detected.pattern || 'Unknown',
      fabric: detected.fabric || 'Unknown',
      formality: detected.formality || 'Casual',
      shortName: detected.shortName || `${detected.color || ''} ${detected.itemType}`.trim(),
      analysisTimeMs: Date.now() - start,
    });
  } catch (err) {
    console.error('[POST /api/analyze-garment]', err);
    return NextResponse.json(
      {
        error: 'Could not read this photo right now. Please tap Retry or enter details yourself.',
        analysisTimeMs: Date.now() - start,
      },
      { status: 500 }
    );
  }
}
