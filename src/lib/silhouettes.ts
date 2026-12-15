import { AestheticVibe, BodyType, OccasionType, SilhouetteBlueprint } from '@/types';

export const SILHOUETTE_BLUEPRINTS: Record<BodyType, SilhouetteBlueprint> = {
  hourglass: {
    id: 'hourglass',
    name: 'Hourglass',
    editorialTitle: 'Balanced Symmetry',
    tagline: 'Defined waist with harmonious shoulder and hip proportions.',
    proportionsSummary:
      'Your shoulders and hips sit in natural equilibrium while your waist curves cleanly inward. The styling objective is to honor that natural architecture without overwhelming it in boxy volume.',
    idealNecklines: ['Sweetheart & Soft V-Neck', 'Wrap & Surplice', 'Off-Shoulder Boatneck'],
    idealHemlines: ['Bias-Cut Midi', 'High-Waist Pencil', 'Cropped Tailored Jacket at Waist'],
    tailoringCuts: [
      'Single-breasted darted blazers that nip softly at the true waist',
      'High-waisted wide-leg trousers with fluid drape from the hip',
      'Belted trench coats and bias-draped column silhouettes',
    ],
    trouserRises: ['True High-Rise (sits cleanly at narrowest waist)', 'Contoured Mid-Rise'],
    recommendedFabrics: ['Fluid Mulberry Silk', 'Fine Merino Knit', 'Structured Wool Crepe'],
    proportionTricks: [
      'Anchor waistbands at your natural curve—avoid low-slung cuts that shorten the torso',
      'Keep jacket lengths ending either at the hip bone or cropped at the waist',
    ],
    reginaRule:
      'Always anchor the waist first—avoid stiff, un-darted box cuts that erase your natural vertical proportion.',
  },
  pear: {
    id: 'pear',
    name: 'Pear / Triangle',
    editorialTitle: 'Sculpted Upper Line',
    tagline: 'Graceful hip curve balanced by a narrower shoulder line.',
    proportionsSummary:
      'Your visual weight settles below the waist with a refined upper frame and defined waist. We build editorial poise by drawing light, structure, and width upward toward the collarbone.',
    idealNecklines: ['Structured Boatneck', 'Wide Square Neck', 'Draped Cowl & Asymmetric'],
    idealHemlines: ['A-Line Midi Skirt', 'Full-Length Wide Trouser', 'Hip-Grazing Structured Blazer'],
    tailoringCuts: [
      'Sharp shoulder-padded blazers ending just above or below the widest hip point',
      'Dark-toned, clean-front pleated trousers that skim rather than cling',
      'Statement sleeves, crisp lapels, or layered scarves that broaden the upper frame',
    ],
    trouserRises: ['Structured High-Rise with Side Zip', 'Flat-Front Mid-High Rise'],
    recommendedFabrics: ['Crisp Cotton Poplin', 'Matte Gabardine', 'Heavy Satin Charmeuse'],
    proportionTricks: [
      'Pair lighter luminous tops or structured jackets with deeper charcoal or espresso bottoms',
      'Let blazer hemlines hit right above or below the widest hip curve—never directly across it',
    ],
    reginaRule:
      'Treat your upper half as the focal canvas—luminous ivory tops paired with deep charcoal or espresso bottoms create instant proportion balance.',
  },
  inverted_triangle: {
    id: 'inverted_triangle',
    name: 'Inverted Triangle',
    editorialTitle: 'Grounded Fluidity',
    tagline: 'Commanding shoulder presence paired with a streamlined lower frame.',
    proportionsSummary:
      'Broad, athletic shoulders give you natural runway posture. Our tailoring goal is to soften shoulder bulk while introducing architectural volume and drape through the hips and legs.',
    idealNecklines: ['Deep Narrow V-Neck', 'Halter & Asymmetric One-Shoulder', 'Scoop & U-Neck'],
    idealHemlines: ['Wide-Leg Palazzo Trouser', 'Bias Slip Midi Skirt', 'Longline Unstructured Coat'],
    tailoringCuts: [
      'Raglan or soft-shoulder outerwear without heavy padding',
      'Double-pleated wide-leg trousers and A-line skirts that add lower-half movement',
      'Wrap tops and peplum-subtle waistlines that create hip curve',
    ],
    trouserRises: ['Mid-to-High Rise with Double Pleats', 'Wide-Belted Paperbag Rise'],
    recommendedFabrics: ['Liquid Satin', 'Soft Cashmere', 'Pleated Linen-Wool Blend'],
    proportionTricks: [
      'Use narrow vertical lapels and V-necklines to visually draw shoulder width inward',
      'Introduce texture, pleats, and lighter tones below the waist to ground your frame',
    ],
    reginaRule:
      'Keep upper tailoring sleek and collarless or V-cut, then let dramatic trouser volume carry the silhouette.',
  },
  rectangle: {
    id: 'rectangle',
    name: 'Rectangle',
    editorialTitle: 'Architectural Dimension',
    tagline: 'Streamlined, elongated line with minimal waist-to-hip contrast.',
    proportionsSummary:
      'Your shoulder, waist, and hip measurements align vertically, giving you the quintessential editorial runway frame. We create dimension through strategic cinching, tactile layering, and sculptural draping.',
    idealNecklines: ['Asymmetric Slash', 'Classic Crew & Mock Turtleneck', 'Open Collar Lapel'],
    idealHemlines: ['Belted Midi', 'Cropped Ankle Trouser', 'Layered Longline Trench'],
    tailoringCuts: [
      'Double-breasted blazers worn open or cinched with a slim calfskin belt',
      'Paperbag or belted high-waisted trousers to sculpt waist definition',
      'Bias-cut dresses and asymmetrical wrap silhouettes that introduce curve',
    ],
    trouserRises: ['Belted High-Rise', 'Pleated Tailored Mid-Rise'],
    recommendedFabrics: ['Crisp Poplin', 'Ribbed Fine Knit', 'Tailored Linen Twill'],
    proportionTricks: [
      'Create subtle waist punctuation with a slim belt or French tuck over fluid separates',
      'Layer contrasting textures—matte wool over liquid silk—to sculpt visual depth',
    ],
    reginaRule:
      'Play with tonal layering and subtle waist punctuation—a French tuck or thin leather belt transforms clean lines into sculpted elegance.',
  },
  apple: {
    id: 'apple',
    name: 'Apple / Round',
    editorialTitle: 'Elongated Verticality',
    tagline: 'Luminous upper frame and slender legs with softer midsection volume.',
    proportionsSummary:
      'You carry warmth through the torso with graceful limbs and strong collarbone definition. We craft effortless authority through unbroken vertical lines, open necklines, and fluid mid-weight drape.',
    idealNecklines: ['Elongated V-Neck', 'Open Mandarin Collar', 'Draped Wrap Front'],
    idealHemlines: ['Column Midi', 'Just-Above-Knee Tailored Shift', 'Straight Ankle Trouser'],
    tailoringCuts: [
      'Open-front longline blazers and fluid trench coats creating an uninterrupted vertical column',
      'Empire-subtle or gently skimming bias dresses (never tight elastic waistbands)',
      'Monochrome tonal dressing paired with pointed-toe heels to lengthen the leg line',
    ],
    trouserRises: ['Clean Side-Zip Mid-Rise', 'Flat-Front Ankle Cigarette Cut'],
    recommendedFabrics: ['Fluid Silk Crepe', 'Lightweight Ponte', 'Breathable Linen-Silk'],
    proportionTricks: [
      'Keep outer jackets unbuttoned to create two vertical framing lines down the torso',
      'Pair monochrome inner columns with pointed-toe footwear to maximize leg elongation',
    ],
    reginaRule:
      'Think in vertical ribbons of color—an unbuttoned tailored coat over a tonal top and straight trouser creates effortless poise.',
  },
};

export const BODY_TYPE_LIST: SilhouetteBlueprint[] = [
  SILHOUETTE_BLUEPRINTS.hourglass,
  SILHOUETTE_BLUEPRINTS.pear,
  SILHOUETTE_BLUEPRINTS.inverted_triangle,
  SILHOUETTE_BLUEPRINTS.rectangle,
  SILHOUETTE_BLUEPRINTS.apple,
];

export interface QuizQuestion {
  id: 'shoulders_hips' | 'waist_definition' | 'weight_distribution';
  question: string;
  options: Array<{ label: string; value: string; hint: string }>;
}

export const PROPORTION_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'shoulders_hips',
    question: 'Compare your shoulder line to the widest part of your hips:',
    options: [
      {
        label: 'Balanced & aligned',
        value: 'balanced',
        hint: 'Shoulders and hips appear roughly the same width.',
      },
      {
        label: 'Hips slightly wider',
        value: 'hips_wider',
        hint: 'Lower frame feels fuller than the shoulder line.',
      },
      {
        label: 'Shoulders noticeably broader',
        value: 'shoulders_wider',
        hint: 'Upper frame has more presence than hips.',
      },
    ],
  },
  {
    id: 'waist_definition',
    question: 'How would you describe your natural waist curve?',
    options: [
      {
        label: 'Clearly defined inward curve',
        value: 'defined',
        hint: 'A distinct cinch between ribcage and hips.',
      },
      {
        label: 'Straight & streamlined',
        value: 'straight',
        hint: 'Subtle waist curve with an elongated torso.',
      },
      {
        label: 'Softer through the midsection',
        value: 'soft',
        hint: 'Less waist indentation, fuller bust or torso.',
      },
    ],
  },
  {
    id: 'weight_distribution',
    question: 'Which tailoring challenge feels most familiar?',
    options: [
      {
        label: 'Waistbands gap at the back',
        value: 'gap_waist',
        hint: 'Trousers fit hips cleanly but feel loose at the waist.',
      },
      {
        label: 'Blazers feel snug at shoulders',
        value: 'snug_shoulders',
        hint: 'Tops fit shoulders while trousers feel roomier.',
      },
      {
        label: 'Need more shape around the waist',
        value: 'need_shape',
        hint: 'Shift dresses hang straight unless belted.',
      },
      {
        label: 'Midsection pulls on button-downs',
        value: 'midsection_pull',
        hint: 'Prefer fluid tops that skim cleanly.',
      },
    ],
  },
];

export function scoreProportionQuiz(answers: {
  shoulders_hips: string;
  waist_definition: string;
  weight_distribution: string;
}): { bodyType: BodyType; explanation: string } {
  const { shoulders_hips, waist_definition, weight_distribution } = answers;

  if (shoulders_hips === 'shoulders_wider' || weight_distribution === 'snug_shoulders') {
    return {
      bodyType: 'inverted_triangle',
      explanation:
        'Your upper frame carries natural structure—pairing sleek V-necklines with fluid trouser volume will balance your proportions.',
    };
  }
  if (
    shoulders_hips === 'hips_wider' ||
    (weight_distribution === 'gap_waist' && waist_definition !== 'soft')
  ) {
    if (shoulders_hips === 'balanced' && waist_definition === 'defined') {
      return {
        bodyType: 'hourglass',
        explanation:
          'Your balanced shoulder-to-hip alignment and defined waist thrive in tailored cuts that trace your natural silhouette.',
      };
    }
    return {
      bodyType: 'pear',
      explanation:
        'Your defined waist and graceful hip curve shine when structured tops and luminous details frame the collarbone.',
    };
  }
  if (waist_definition === 'soft' || weight_distribution === 'midsection_pull') {
    return {
      bodyType: 'apple',
      explanation:
        'Elongated vertical layering, open V-necklines, and fluid fabrics will highlight your neckline and lengthen your frame.',
    };
  }
  if (shoulders_hips === 'balanced' && waist_definition === 'defined') {
    return {
      bodyType: 'hourglass',
      explanation:
        'Your harmonious upper and lower proportions with a sculpted waist are ideal for cinched tailoring and bias drapes.',
    };
  }
  return {
    bodyType: 'rectangle',
    explanation:
      'Your streamlined, runway-ready vertical line responds beautifully to belted tailoring, tonal layering, and tactile contrast.',
  };
}

export const AESTHETIC_VIBES: Array<{
  id: AestheticVibe;
  subtitle: string;
  paletteNote: string;
  imageUrl: string;
}> = [
  {
    id: 'Executive Power Dressing',
    subtitle: 'Commanding boardroom structure, crisp lapels & unspoken authority.',
    paletteNote: 'Charcoal, Ivory, Camel & Black Patent',
    imageUrl: '/images/look-editorial-1.jpg',
  },
  {
    id: 'Old Money Minimalist',
    subtitle: 'Quiet luxury, camel wool, crisp poplin & tonal restraint.',
    paletteNote: 'Ivory, Camel, Espresso & Brushed Gold',
    imageUrl: '/images/prod-camel-blazer.jpg',
  },
  {
    id: 'Contemporary Chic',
    subtitle: 'Architectural silhouettes, fluid satin & modern restraint.',
    paletteNote: 'Chalk, Stone, Onyx & Champagne',
    imageUrl: '/images/prod-tailored-vest.jpg',
  },
  {
    id: 'Indo-Western Fusion',
    subtitle: 'Sculptural Indian craft balanced with sharp European tailoring.',
    paletteNote: 'Raw Silk Ivory, Antique Gold & Charcoal',
    imageUrl: '/images/look-bridal-1.jpg',
  },
  {
    id: 'Evening & Occasion',
    subtitle: 'Liquid bias drape, subtle skin reveal & luminous accents.',
    paletteNote: 'Blush Satin, Deep Burgundy & Wine',
    imageUrl: '/images/look-editorial-2.jpg',
  },
];

export const OCCASIONS: Array<{ id: OccasionType; detail: string }> = [
  { id: 'Boardroom / Executive', detail: 'Commanding presence with effortless polish' },
  { id: 'Gallery & Cocktail', detail: 'Artful proportions with refined evening ease' },
  { id: 'Wedding & Festive', detail: 'Luminous occasion wear with heirloom restraint' },
  { id: 'Weekend Luxury', detail: 'Relaxed silhouettes grounded in noble fabrics' },
  { id: 'Intimate Dinner', detail: 'Tactile drape and understated allure' },
];
