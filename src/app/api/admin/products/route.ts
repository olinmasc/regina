import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/auth';
import { createProduct, getAllProducts } from '@/lib/db';
import { AestheticVibe, BodyType, ProductCategory } from '@/types';

export const dynamic = 'force-dynamic';

const productSchema = z.object({
  title: z.string().min(2).max(160),
  brand: z.string().min(1).max(100),
  category: z.enum([
    'Top',
    'Bottom',
    'Outerwear',
    'Dress',
    'Footwear',
    'Bag',
    'Jewelry',
  ]),
  bodyTypes: z
    .array(
      z.enum([
        'hourglass',
        'pear',
        'inverted_triangle',
        'rectangle',
        'apple',
      ])
    )
    .min(1),
  aestheticTags: z
    .array(
      z.enum([
        'Executive Power Dressing',
        'Old Money Minimalist',
        'Contemporary Chic',
        'Indo-Western Fusion',
        'Evening & Occasion',
      ])
    )
    .min(1),
  priceDisplay: z.string().min(1).max(40),
  imageUrl: z.string().min(1),
  affiliateUrl: z
    .string()
    .min(1)
    .refine((u) => /^https?:\/\//i.test(u), {
      message: 'Affiliate URL must start with http:// or https://',
    }),
  stylingNote: z.string().min(2).max(500),
  active: z.boolean().optional().default(true),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const products = getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid product details.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const product = createProduct({
      title: parsed.data.title,
      brand: parsed.data.brand,
      category: parsed.data.category as ProductCategory,
      bodyTypes: parsed.data.bodyTypes as BodyType[],
      aestheticTags: parsed.data.aestheticTags as AestheticVibe[],
      priceDisplay: parsed.data.priceDisplay,
      imageUrl: parsed.data.imageUrl,
      affiliateUrl: parsed.data.affiliateUrl,
      stylingNote: parsed.data.stylingNote,
      active: parsed.data.active,
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/admin/products]', err);
    return NextResponse.json(
      { error: 'Unable to create product.' },
      { status: 500 }
    );
  }
}
