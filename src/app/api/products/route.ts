import { NextResponse } from 'next/server';
import { getActiveProducts } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const products = getActiveProducts();
  return NextResponse.json({ products });
}
