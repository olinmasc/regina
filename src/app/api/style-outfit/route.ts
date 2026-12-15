import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  incrementProductImpressions,
  recordStylistSession,
} from '@/lib/db';
import { generateStyledLooks } from '@/lib/stylist-engine';
import {
  AestheticVibe,
  BodyType,
  GarmentCategory,
  OccasionType,
} from '@/types';

export const maxDuration = 60;

const styleRequestSchema = z.object({
  bodyType: z.enum([
    'hourglass',
    'pear',
    'inverted_triangle',
    'rectangle',
    'apple',
  ]),
  aesthetic: z.enum([
    'Executive Power Dressing',
    'Old Money Minimalist',
    'Contemporary Chic',
    'Indo-Western Fusion',
    'Evening & Occasion',
  ]),
  occasion: z.enum([
    'Boardroom / Executive',
    'Gallery & Cocktail',
    'Wedding & Festive',
    'Weekend Luxury',
    'Intimate Dinner',
  ]),
  garments: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1).max(120),
        category: z.enum([
          'Top',
          'Bottom',
          'Outerwear',
          'Dress',
          'Footwear',
          'Bag',
          'Jewelry',
          'Accessory',
        ]),
        imageDataUrl: z.string().min(1),
      })
    )
    .min(2, 'Please upload at least 2 garments.')
    .max(8, 'Maximum 8 garments per styling session.'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = styleRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid styling request.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { bodyType, aesthetic, occasion, garments } = parsed.data;

    const { looks, mode } = await generateStyledLooks({
      bodyType: bodyType as BodyType,
      aesthetic: aesthetic as AestheticVibe,
      occasion: occasion as OccasionType,
      garments: garments.map((g) => ({
        ...g,
        category: g.category as GarmentCategory,
      })),
    });

    const recommendedProductIds = looks.flatMap((look) =>
      look.recommendations
        .map((r) => r.productId)
        .filter((id): id is string => Boolean(id))
    );

    incrementProductImpressions(recommendedProductIds);

    const sessionId = recordStylistSession({
      bodyType: bodyType as BodyType,
      aesthetic: aesthetic as AestheticVibe,
      occasion,
      garmentCategories: garments.map((g) => g.category),
      garmentCount: garments.length,
      aiMode: mode,
    });

    return NextResponse.json({
      sessionId,
      mode,
      looks,
    });
  } catch (err) {
    console.error('[POST /api/style-outfit]', err);
    return NextResponse.json(
      { error: 'Unable to generate looks right now. Please try again.' },
      { status: 500 }
    );
  }
}
