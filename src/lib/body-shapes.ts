import {
  BodyShape,
  BodyShapeGuide,
  FormalityLevel,
  GarmentCulture,
  GarmentItemType,
  GarmentPattern,
  GarmentSlot,
  OccasionType,
} from '@/types';

export const BODY_SHAPE_GUIDES: Record<BodyShape, BodyShapeGuide> = {
  hourglass: {
    id: 'hourglass',
    name: 'Hourglass',
    shortLine: 'Shoulders and hips are about the same width with a clear waist.',
    summary:
      'Clothes that gently follow your natural waist feel comfortable and balanced.',
    fitTips: [
      'Wrap tops, V-necks, and fitted waistbands highlight your natural shape.',
      'Tailored blazers and high-rise trousers keep lines clean and easy.',
    ],
    indianWearTips: [
      'Fitted blouses with draped sarees and belted kurtas look effortless.',
    ],
  },
  pear: {
    id: 'pear',
    name: 'Pear / Triangle',
    shortLine: 'Hips are wider than your shoulders, with a clear waist.',
    summary:
      'Drawing attention near your shoulders and neckline creates a balanced look.',
    fitTips: [
      'Boat necks, square necks, and structured jackets frame your upper body well.',
      'A-line skirts and straight or wide-leg trousers move easily.',
    ],
    indianWearTips: [
      'Bright or embroidered kurtas and dupattas pair well with plain solid bottoms.',
    ],
  },
  inverted_triangle: {
    id: 'inverted_triangle',
    name: 'Inverted Triangle',
    shortLine: 'Shoulders are wider than your hips.',
    summary:
      'Simple necklines paired with fuller bottoms create an easy, balanced outline.',
    fitTips: [
      'V-necks and soft shoulders feel relaxed and open.',
      'Wide-leg trousers, pleated skirts, and A-line dresses add nice movement below.',
    ],
    indianWearTips: [
      'Flared lehengas, palazzos, and A-line kurtas complement your shoulder line.',
    ],
  },
  rectangle: {
    id: 'rectangle',
    name: 'Rectangle',
    shortLine: 'Shoulders, waist, and hips are similar in width.',
    summary:
      'Layering, gentle waist shaping, and texture add easy shape to any outfit.',
    fitTips: [
      'Belted dresses, tucked shirts, and open jackets add natural curve.',
      'Mixing fabrics like crisp cotton with soft knits creates interest.',
    ],
    indianWearTips: [
      'Layered ethnic jackets, pleated sarees, and straight kurtas with dupattas work well.',
    ],
  },
  apple: {
    id: 'apple',
    name: 'Apple / Round',
    shortLine: 'Fullness sits mainly around the middle with slimmer legs.',
    summary:
      'Open necklines and smooth vertical lines create a relaxed, polished feel.',
    fitTips: [
      'V-necks, wrap fronts, and open blazers keep the look light and easy.',
      'Straight trousers and knee-length or midi dresses offer comfortable movement.',
    ],
    indianWearTips: [
      'Straight kurtas with open side slits, light sarees, and vertical dupattas drape nicely.',
    ],
  },
};

export const BODY_SHAPE_LIST: BodyShapeGuide[] = [
  BODY_SHAPE_GUIDES.hourglass,
  BODY_SHAPE_GUIDES.pear,
  BODY_SHAPE_GUIDES.inverted_triangle,
  BODY_SHAPE_GUIDES.rectangle,
  BODY_SHAPE_GUIDES.apple,
];

export const BODY_SHAPE_QUIZ = [
  {
    id: 'width',
    question: 'Compared to your hips, your shoulders look:',
    options: [
      { label: 'About the same width', value: 'same' },
      { label: 'Narrower than my hips', value: 'narrower' },
      { label: 'Wider than my hips', value: 'wider' },
    ],
  },
  {
    id: 'waist',
    question: 'Your waist feels:',
    options: [
      { label: 'Clearly curved in', value: 'curved' },
      { label: 'Fairly straight', value: 'straight' },
      { label: 'Softer through the middle', value: 'soft' },
    ],
  },
];

export function calculateBodyShape(answers: {
  width: string;
  waist: string;
}): BodyShape {
  if (answers.width === 'wider') return 'inverted_triangle';
  if (answers.width === 'narrower') return 'pear';
  if (answers.waist === 'soft') return 'apple';
  if (answers.waist === 'curved') return 'hourglass';
  return 'rectangle';
}

export const OCCASION_LIST: Array<{ id: OccasionType; helper: string }> = [
  { id: 'Office / Work', helper: 'Meetings, desk days, and interviews' },
  { id: 'Casual / Everyday', helper: 'Errands, coffee, and weekends' },
  { id: 'Dinner / Evening', helper: 'Dinners, parties, and evenings out' },
  { id: 'Wedding / Festive', helper: 'Weddings, festivals, and family functions' },
  { id: 'Formal Event', helper: 'Talks, ceremonies, and formal gatherings' },
];

export const INDIAN_ITEM_TYPES: GarmentItemType[] = [
  'Saree',
  'Kurta',
  'Lehenga',
  'Salwar / Churidar',
  'Dupatta',
  'Blouse / Choli',
  'Ethnic Jacket',
];

export const WESTERN_ITEM_TYPES: GarmentItemType[] = [
  'Shirt / Top',
  'T-Shirt',
  'Trousers / Pants',
  'Jeans',
  'Skirt',
  'Dress',
  'Blazer / Jacket',
  'Sweater / Cardigan',
  'Shoes',
  'Bag',
  'Jewelry / Accessory',
];

export const ALL_ITEM_TYPES: GarmentItemType[] = [
  ...WESTERN_ITEM_TYPES,
  ...INDIAN_ITEM_TYPES,
];

export const PATTERN_OPTIONS: GarmentPattern[] = [
  'Solid',
  'Striped',
  'Checked',
  'Floral',
  'Printed',
  'Embroidered',
  'Textured',
  'Unknown',
];

export const FORMALITY_OPTIONS: FormalityLevel[] = [
  'Casual',
  'Smart Casual',
  'Work / Formal',
  'Festive / Evening',
];

export function deriveSlotAndCulture(itemType: GarmentItemType): {
  slot: GarmentSlot;
  culture: GarmentCulture;
} {
  switch (itemType) {
    case 'Saree':
    case 'Lehenga':
      return { slot: 'full_outfit', culture: 'indian' };
    case 'Dress':
      return { slot: 'full_outfit', culture: 'western' };
    case 'Kurta':
      return { slot: 'top', culture: 'indian' };
    case 'Blouse / Choli':
      return { slot: 'top', culture: 'indian' };
    case 'Salwar / Churidar':
      return { slot: 'bottom', culture: 'indian' };
    case 'Dupatta':
      return { slot: 'dupatta', culture: 'indian' };
    case 'Ethnic Jacket':
      return { slot: 'outerwear', culture: 'indian' };
    case 'Shirt / Top':
    case 'T-Shirt':
    case 'Sweater / Cardigan':
      return { slot: 'top', culture: 'western' };
    case 'Trousers / Pants':
    case 'Jeans':
    case 'Skirt':
      return { slot: 'bottom', culture: 'western' };
    case 'Blazer / Jacket':
      return { slot: 'outerwear', culture: 'western' };
    case 'Shoes':
      return { slot: 'footwear', culture: 'neutral' };
    case 'Bag':
    case 'Jewelry / Accessory':
      return { slot: 'accessory', culture: 'neutral' };
  }
}

export const COMMON_COLORS = [
  'Black',
  'White',
  'Ivory / Cream',
  'Beige / Tan',
  'Brown',
  'Grey',
  'Navy',
  'Blue',
  'Red',
  'Maroon / Burgundy',
  'Pink',
  'Green',
  'Olive',
  'Yellow / Mustard',
  'Orange',
  'Purple',
  'Gold',
  'Silver',
  'Multicolour',
];
