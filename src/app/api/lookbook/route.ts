import { NextResponse } from 'next/server';
import { getLookbookWithProducts } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const items = getLookbookWithProducts();
    return NextResponse.json({ items });
  } catch (err) {
    console.error('[GET /api/lookbook]', err);
    return NextResponse.json(
      { error: 'Unable to load lookbook.' },
      { status: 500 }
    );
  }
}
