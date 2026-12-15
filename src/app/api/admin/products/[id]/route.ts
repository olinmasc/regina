import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/auth';
import { deleteProduct, updateProduct } from '@/lib/db';
import { AestheticVibe, BodyType, ProductCategory } from '@/types';

const updateProductSchema = z.object({
  title: z.string().min(2).max(160).optional(),
  brand: z.string().min(1).max(100).optional(),
  category: z
    .enum([
      'Top',
      'Bottom',
      'Outerwear',
      'Dress',
      'Footwear',
      'Bag',
      'Jewelry',
    ])
    .optional(),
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
    .min(1)
    .optional(),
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
    .min(1)
    .optional(),
  priceDisplay: z.string().min(1).max(40).optional(),
  imageUrl: z.string().min(1).optional(),
  affiliateUrl: z
    .string()
    .min(1)
    .refine((u) => /^https?:\/\//i.test(u), {
      message: 'Affiliate URL must start with http:// or https://',
    })
    .optional(),
  stylingNote: z.string().min(2).max(500).optional(),
  active: z.boolean().optional(),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid product update.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated = updateProduct(id, {
      ...parsed.data,
      category: parsed.data.category as ProductCategory | undefined,
      bodyTypes: parsed.data.bodyTypes as BodyType[] | undefined,
      aestheticTags: parsed.data.aestheticTags as AestheticVibe[] | undefined,
    });

    if (!updated) {
      return NextResponse.json(
        { error: 'Product not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error('[PUT /api/admin/products/[id]]', err);
    return NextResponse.json(
      { error: 'Unable to update product.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const removed = deleteProduct(id);
    if (!removed) {
      return NextResponse.json(
        { error: 'Product not found.' },
        { status: 404 }
      );
    }
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error('[DELETE /api/admin/products/[id]]', err);
    return NextResponse.json(
      { error: 'Unable to delete product.' },
      { status: 500 }
    );
  }
}
