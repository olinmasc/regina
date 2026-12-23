export interface RealService {
  id: string;
  title: string;
  summary: string;
  details: string[];
  tags: string[];
}

export const REAL_SERVICES: RealService[] = [
  {
    id: 'personal-styling',
    title: '1-on-1 Personal Styling',
    summary:
      'Help choosing clothes and fits that suit your body shape and daily life.',
    details: [
      'Simple guidance on necklines, lengths, and fits that feel comfortable and look neat.',
      'Ideas for work, family events, and everyday outfits tailored to your budget.',
    ],
    tags: ['personal', 'body shape', 'fits', 'everyday', 'events'],
  },
  {
    id: 'wardrobe-review',
    title: 'Wardrobe Review',
    summary: 'Sort through what you already own to build easy everyday outfits.',
    details: [
      'Decide what to keep, tailor, or set aside so getting dressed takes less time.',
      'Pair your existing tops, bottoms, and Indian wear into ready-to-wear combinations.',
    ],
    tags: ['closet', 'wardrobe', 'indian wear', 'outfits', 'pairing'],
  },
  {
    id: 'corporate-workshops',
    title: 'Corporate & College Workshops',
    summary:
      'Practical group sessions on dressing well and making a strong first impression.',
    details: [
      'Designed for office teams, new hires, and college students preparing for interviews.',
      'Covers neat workwear, colour pairing, grooming basics, and confident body language.',
    ],
    tags: ['office', 'corporate', 'college', 'students', 'interviews', 'group'],
  },
  {
    id: 'online-styling',
    title: 'Online Styling Session',
    summary: 'One-on-one styling advice over video call from anywhere.',
    details: [
      'Review your body shape, colours, and clothes straight from your phone or laptop.',
      'Great for busy schedules or clients outside the city.',
    ],
    tags: ['online', 'video', 'virtual', 'remote', 'colours'],
  },
];
