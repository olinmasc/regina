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
    gender: 'women',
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
    gender: 'women',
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
    gender: 'women',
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
    gender: 'women',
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
    gender: 'women',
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

  // Men's body shapes
  trapezoid: {
    id: 'trapezoid',
    gender: 'men',
    name: 'Trapezoid',
    shortLine:
      'Shoulders and chest are slightly broader than your waist and hips.',
    summary:
      'Most classic cuts fit you easily, so clean tailoring and good shoulder seams do the work.',
    fitTips: [
      'Slim or regular-fit shirts, polos, and single-breasted blazers follow your natural taper cleanly.',
      'Straight or tapered trousers and dark jeans keep the lower half sharp and balanced.',
    ],
    indianWearTips: [
      'Well-fitted straight kurtas paired with a structured Nehru jacket or bandhgala look crisp.',
    ],
  },
  male_inverted_triangle: {
    id: 'male_inverted_triangle',
    gender: 'men',
    name: 'Inverted Triangle',
    shortLine:
      'Shoulders and chest are noticeably broader with a narrower waist and hips.',
    summary:
      'Unpadded shoulders and slightly relaxed bottoms keep your upper and lower halves balanced.',
    fitTips: [
      'Choose V-necks, open-collar shirts, and soft unpadded jackets to keep the shoulders relaxed.',
      'Straight-leg trousers, chinos, and slim-straight jeans add clean balance below.',
    ],
    indianWearTips: [
      'Simple straight kurtas paired with relaxed pyjamas, dhoti pants, or straight churidars feel balanced.',
    ],
  },
  male_rectangle: {
    id: 'male_rectangle',
    gender: 'men',
    name: 'Rectangle',
    shortLine: 'Shoulders, waist, and hips are roughly the same width.',
    summary:
      'Structured layers, crisp collars, and subtle texture add shape across your shoulders and chest.',
    fitTips: [
      'Structured blazers, overshirts, and layered sweaters build natural definition up top.',
      'Horizontal stripes, chest pockets, and tapered trousers add easy proportion.',
    ],
    indianWearTips: [
      'A fitted Nehru jacket, bandhgala, or lightly textured sherwani adds sharp structure over a kurta.',
    ],
  },
  male_triangle: {
    id: 'male_triangle',
    gender: 'men',
    name: 'Triangle',
    shortLine: 'Waist and hips are slightly wider than your shoulders.',
    summary:
      'Structured shoulders and darker, straight-cut bottoms draw focus upward comfortably.',
    fitTips: [
      'Structured jackets, crisp collared shirts, and light upper layers frame the shoulders well.',
      'Straight-leg trousers in solid dark shades create a smooth, relaxed line.',
    ],
    indianWearTips: [
      'Well-structured bandhgalas or Nehru jackets with darker straight kurtas keep lines clean and sharp.',
    ],
  },
  oval: {
    id: 'oval',
    gender: 'men',
    name: 'Oval / Round',
    shortLine:
      'Fullness sits mainly through the torso with slimmer arms and legs.',
    summary:
      'Vertical lines, breathable fabrics, and neat mid-rise fits look sharp and feel comfortable.',
    fitTips: [
      'Open jackets, V-neck knits, and vertical stripes or single-tone outfits create a clean vertical line.',
      'Straight-cut trousers and neat hems keep proportions smooth without tightness.',
    ],
    indianWearTips: [
      'Longer straight kurtas in matte fabrics with an open ethnic jacket and straight pyjama drape smoothly.',
    ],
  },
};

export const WOMEN_BODY_SHAPES: BodyShapeGuide[] = [
  BODY_SHAPE_GUIDES.hourglass,
  BODY_SHAPE_GUIDES.pear,
  BODY_SHAPE_GUIDES.inverted_triangle,
  BODY_SHAPE_GUIDES.rectangle,
  BODY_SHAPE_GUIDES.apple,
];

export const MEN_BODY_SHAPES: BodyShapeGuide[] = [
  BODY_SHAPE_GUIDES.trapezoid,
  BODY_SHAPE_GUIDES.male_inverted_triangle,
  BODY_SHAPE_GUIDES.male_rectangle,
  BODY_SHAPE_GUIDES.male_triangle,
  BODY_SHAPE_GUIDES.oval,
];

export const BODY_SHAPE_LIST: BodyShapeGuide[] = [
  ...WOMEN_BODY_SHAPES,
  ...MEN_BODY_SHAPES,
];

export const ALL_BODY_SHAPE_IDS = [
  'hourglass',
  'pear',
  'inverted_triangle',
  'rectangle',
  'apple',
  'trapezoid',
  'male_inverted_triangle',
  'male_rectangle',
  'male_triangle',
  'oval',
] as const;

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

export const MEN_BODY_SHAPE_QUIZ = [
  {
    id: 'shoulders',
    question: 'Compared to your waist and hips, your shoulders look:',
    options: [
      { label: 'Much wider than my waist', value: 'much_wider' },
      { label: 'Slightly wider than my waist', value: 'slightly_wider' },
      { label: 'About the same width', value: 'same' },
      { label: 'Slightly narrower than my waist', value: 'narrower' },
    ],
  },
  {
    id: 'waist',
    question: 'Through the middle, your torso feels:',
    options: [
      { label: 'Straight and lean', value: 'straight' },
      { label: 'Slightly tapered', value: 'tapered' },
      { label: 'Fuller / rounder', value: 'round' },
    ],
  },
];

export function calculateMenBodyShape(answers: {
  shoulders: string;
  waist: string;
}): BodyShape {
  if (answers.waist === 'round' && answers.shoulders !== 'much_wider') {
    return answers.shoulders === 'narrower' ? 'male_triangle' : 'oval';
  }
  if (answers.shoulders === 'much_wider') return 'male_inverted_triangle';
  if (answers.shoulders === 'slightly_wider') return 'trapezoid';
  if (answers.shoulders === 'narrower') return 'male_triangle';
  return 'male_rectangle';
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
  'Sherwani',
  'Nehru Jacket / Bandhgala',
  'Pyjama / Dhoti',
];

export const WESTERN_ITEM_TYPES: GarmentItemType[] = [
  'Shirt / Top',
  'T-Shirt',
  'Polo Shirt',
  'Trousers / Pants',
  'Jeans',
  'Shorts',
  'Skirt',
  'Dress',
  'Suit / Tuxedo',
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
    case 'Sherwani':
      return { slot: 'full_outfit', culture: 'indian' };
    case 'Dress':
    case 'Suit / Tuxedo':
      return { slot: 'full_outfit', culture: 'western' };
    case 'Kurta':
    case 'Blouse / Choli':
      return { slot: 'top', culture: 'indian' };
    case 'Salwar / Churidar':
    case 'Pyjama / Dhoti':
      return { slot: 'bottom', culture: 'indian' };
    case 'Dupatta':
      return { slot: 'dupatta', culture: 'indian' };
    case 'Ethnic Jacket':
    case 'Nehru Jacket / Bandhgala':
      return { slot: 'outerwear', culture: 'indian' };
    case 'Shirt / Top':
    case 'T-Shirt':
    case 'Polo Shirt':
    case 'Sweater / Cardigan':
      return { slot: 'top', culture: 'western' };
    case 'Trousers / Pants':
    case 'Jeans':
    case 'Shorts':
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
