import React from 'react';
import { getActiveProducts } from '@/lib/db';
import { HomeClient } from '@/components/home/HomeClient';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const affiliateProducts = getActiveProducts();
  return <HomeClient affiliateProducts={affiliateProducts} />;
}
