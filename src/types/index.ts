export type BodyType =
  | 'hourglass'
  | 'pear'
  | 'inverted_triangle'
  | 'rectangle'
  | 'apple';

export type AestheticVibe =
  | 'Executive Power Dressing'
  | 'Old Money Minimalist'
  | 'Contemporary Chic'
  | 'Indo-Western Fusion'
  | 'Evening & Occasion';

export type OccasionType =
  | 'Boardroom / Executive'
  | 'Gallery & Cocktail'
  | 'Wedding & Festive'
  | 'Weekend Luxury'
  | 'Intimate Dinner';

export type GarmentCategory =
  | 'Top'
  | 'Bottom'
  | 'Outerwear'
  | 'Dress'
  | 'Footwear'
  | 'Bag'
  | 'Jewelry'
  | 'Accessory';

export type ProductCategory =
  | 'Top'
  | 'Bottom'
  | 'Outerwear'
  | 'Dress'
  | 'Footwear'
  | 'Bag'
  | 'Jewelry';

export type LookbookCategory =
  | 'Editorial'
  | 'Bridal & Occasion'
  | 'Capsule Wardrobe'
  | 'Street Luxury';

export type SessionCategory =
  | 'Corporate Keynotes'
  | 'Personal Image'
  | 'Community Impact';

export interface WorkshopSession {
  id: string;
  title: string;
  category: SessionCategory;
  location: string;
  audience: string;
  imageUrl: string;
  impactSummary: string;
  caseStudyDetails: string;
  keyTakeaways: string[];
  attendeeQuote: string;
}

export interface SilhouetteBlueprint {
  id: BodyType;
  name: string;
  editorialTitle: string;
  tagline: string;
  proportionsSummary: string;
  idealNecklines: string[];
  idealHemlines: string[];
  tailoringCuts: string[];
  trouserRises: string[];
  recommendedFabrics: string[];
  proportionTricks: string[];
  reginaRule: string;
}

export interface AffiliateProduct {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  bodyTypes: BodyType[];
  aestheticTags: AestheticVibe[];
  priceDisplay: string;
  imageUrl: string;
  affiliateUrl: string;
  stylingNote: string;
  active: boolean;
  clicks: number;
  impressions: number;
  createdAt: string;
  updatedAt: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: LookbookCategory;
  season: string;
  imageUrl: string;
  aspectRatio: 'tall' | 'portrait' | 'square';
  summary: string;
  stylingBreakdown: string;
  clientNote: string;
  productIds: string[];
  products?: AffiliateProduct[];
}

export interface UploadedGarment {
  id: string;
  label: string;
  category: GarmentCategory;
  imageDataUrl: string;
  originalUrl?: string;
  cutoutApplied?: boolean;
}

export interface OutfitHotspot {
  garmentIndex: number;
  x: number;
  y: number;
  note: string;
}

export interface AffiliateRecommendation {
  productId: string | null;
  title: string;
  brand: string;
  category: string;
  priceDisplay: string;
  imageUrl: string;
  stylingNote: string;
  trackedUrl: string;
  isFallbackSearch: boolean;
}

export interface CuratedLook {
  id: string;
  title: string;
  mood: string;
  garmentIndices: number[];
  hotspots: OutfitHotspot[];
  whyItFlatters: string;
  proStylingTweaks: string[];
  recommendations: AffiliateRecommendation[];
}

export interface StylistResponse {
  sessionId: string;
  mode: 'gemini' | 'atelier_curated';
  looks: CuratedLook[];
}

export interface AnalyticsSummary {
  totalSessions: number;
  totalClicks: number;
  totalImpressions: number;
  overallCtr: number;
  activeProductsCount: number;
  garmentDistribution: Array<{ category: string; count: number }>;
  productPerformance: Array<{
    id: string;
    title: string;
    brand: string;
    category: string;
    priceDisplay: string;
    clicks: number;
    impressions: number;
    ctr: number;
    active: boolean;
  }>;
  recentConsultations: ConsultationBooking[];
}

export interface ConsultationBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  notes: string;
  createdAt: string;
}
