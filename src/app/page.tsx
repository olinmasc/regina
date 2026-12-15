import React from 'react';
import { getLookbookWithProducts } from '@/lib/db';
import { HomePageClient } from '@/components/home/HomePageClient';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const lookbookItems = getLookbookWithProducts();
  return <HomePageClient lookbookItems={lookbookItems} />;
}
