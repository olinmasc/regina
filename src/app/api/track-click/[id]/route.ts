import { NextRequest, NextResponse } from 'next/server';
import { recordProductClick } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const source = req.nextUrl.searchParams.get('source') || 'ai_stylist';
    const lookTitle = req.nextUrl.searchParams.get('look') || '';

    const product = recordProductClick(id, source, lookTitle);
    if (!product) {
      return NextResponse.json(
        { error: 'Affiliate piece not found.' },
        { status: 404 }
      );
    }

    let targetUrl = product.affiliateUrl;
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = `https://luxe.ajio.com/search/?text=${encodeURIComponent(
        product.title
      )}`;
    }

    return NextResponse.redirect(targetUrl, 302);
  } catch (err) {
    console.error('[GET /api/track-click/[id]]', err);
    return NextResponse.json(
      { error: 'Redirect failed.' },
      { status: 500 }
    );
  }
}
