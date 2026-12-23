import { ColourUndertone } from '@/types';

export interface ColourSwatch {
  name: string;
  hex: string;
}

export interface UndertoneGuide {
  id: ColourUndertone;
  label: string;
  headline: string;
  summary: string;
  swatches: ColourSwatch[];
  bestNeutrals: string[];
  bestMetals: string;
  indianTip: string;
  westernTip: string;
}

export const COLOUR_QUIZ = [
  {
    id: 'veins',
    question: 'Look at the veins on your inner wrist in natural daylight:',
    options: [
      { label: 'Mostly greenish or olive', value: 'warm' as ColourUndertone },
      { label: 'Mostly blue or purple', value: 'cool' as ColourUndertone },
      { label: 'A mix of blue and green', value: 'neutral' as ColourUndertone },
    ],
  },
  {
    id: 'jewelry',
    question: 'Which metal usually brightens your face more?',
    options: [
      { label: 'Yellow gold or rose gold', value: 'warm' as ColourUndertone },
      { label: 'Silver, platinum, or white gold', value: 'cool' as ColourUndertone },
      { label: 'Both look equally good', value: 'neutral' as ColourUndertone },
    ],
  },
  {
    id: 'white',
    question: 'Which shirt colour feels fresher next to your face?',
    options: [
      { label: 'Cream, ivory, or off-white', value: 'warm' as ColourUndertone },
      { label: 'Crisp pure white', value: 'cool' as ColourUndertone },
      { label: 'Either works nicely', value: 'neutral' as ColourUndertone },
    ],
  },
];

export function calculateUndertone(answers: {
  veins: ColourUndertone;
  jewelry: ColourUndertone;
  white: ColourUndertone;
}): ColourUndertone {
  const counts: Record<ColourUndertone, number> = {
    warm: 0,
    cool: 0,
    neutral: 0,
  };
  counts[answers.veins] += 1;
  counts[answers.jewelry] += 1;
  counts[answers.white] += 1;

  if (counts.warm >= 2) return 'warm';
  if (counts.cool >= 2) return 'cool';
  return 'neutral';
}

export const UNDERTONE_GUIDES: Record<ColourUndertone, UndertoneGuide> = {
  warm: {
    id: 'warm',
    label: 'Warm',
    headline: 'Warm golden & earthy colours',
    summary:
      'Rich, sun-warmed shades bring out a healthy glow and soften shadows near your face.',
    swatches: [
      { name: 'Terracotta', hex: '#C25E3E' },
      { name: 'Mustard Gold', hex: '#D49A2A' },
      { name: 'Olive Green', hex: '#5D6B3C' },
      { name: 'Warm Teal', hex: '#1F6F6D' },
      { name: 'Coral Peach', hex: '#E07A5F' },
      { name: 'Rust Red', hex: '#9E3A26' },
      { name: 'Camel', hex: '#B98E62' },
      { name: 'Ivory Cream', hex: '#F3ECE0' },
    ],
    bestNeutrals: ['Ivory', 'Camel', 'Warm Brown', 'Olive', 'Charcoal'],
    bestMetals: 'Yellow gold, brushed brass, and antique copper.',
    indianTip:
      'Mustard kurtas, rust sarees, olive Nehru jackets, and gold zari borders look especially vibrant.',
    westernTip:
      'Camel blazers, cream shirts, olive chinos, and tan leather shoes feel natural and polished.',
  },
  cool: {
    id: 'cool',
    label: 'Cool',
    headline: 'Cool jewel & crisp clear colours',
    summary:
      'Fresh, blue-based colours sharpen your features and make your complexion look bright and rested.',
    swatches: [
      { name: 'Emerald', hex: '#146B52' },
      { name: 'Royal Blue', hex: '#224C98' },
      { name: 'Wine Burgundy', hex: '#793F49' },
      { name: 'Deep Plum', hex: '#5B2C52' },
      { name: 'Rose Pink', hex: '#C76D88' },
      { name: 'Slate Navy', hex: '#1F304D' },
      { name: 'Cool Grey', hex: '#7D8491' },
      { name: 'Crisp White', hex: '#F7F8FA' },
    ],
    bestNeutrals: ['Crisp White', 'Navy', 'Cool Grey', 'Charcoal', 'Black'],
    bestMetals: 'Silver, platinum, white gold, and pearl.',
    indianTip:
      'Wine, emerald, royal blue, and magenta outfits with silver or pearl details shine effortlessly.',
    westernTip:
      'Crisp white shirts, navy suits or blazers, cool grey trousers, and black footwear stay sharp.',
  },
  neutral: {
    id: 'neutral',
    label: 'Neutral',
    headline: 'Balanced soft & versatile colours',
    summary:
      'You can wear both warm and cool shades comfortably—muted, balanced tones look especially effortless.',
    swatches: [
      { name: 'Dusty Rose', hex: '#C48E89' },
      { name: 'Sage Green', hex: '#7C9380' },
      { name: 'Soft Navy', hex: '#2B3E5A' },
      { name: 'Burgundy', hex: '#793F49' },
      { name: 'Teal Blue', hex: '#2D6A74' },
      { name: 'Warm Taupe', hex: '#9E8B7B' },
      { name: 'Off-White', hex: '#F4F1EC' },
      { name: 'Charcoal', hex: '#3A3A3D' },
    ],
    bestNeutrals: ['Off-White', 'Taupe', 'Soft Navy', 'Stone Grey', 'Black'],
    bestMetals: 'Both yellow gold and silver—champagne gold works especially well.',
    indianTip:
      'Dusty rose, sage, muted teal, and soft burgundy pair beautifully with either gold or silver accents.',
    westernTip:
      'Taupe blazers, sage shirts, soft navy trousers, and off-white knits mix and match with ease.',
  },
};
