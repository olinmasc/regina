import { AffiliateProduct, LookbookItem } from '@/types';

// No placeholder products are seeded.
// Only real affiliate links posted by the admin in /admin will appear.
export const SEED_AFFILIATE_PRODUCTS: Array<
  Omit<AffiliateProduct, 'createdAt' | 'updatedAt'>
> = [];

export const SEED_LOOKBOOK_ITEMS: LookbookItem[] = [];
