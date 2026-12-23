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
      'Simple guidance on necklines, lengths, and fits that feel comfortable and look polished.',
      'Ideas for work, client meetings, family events, and everyday outfits tailored to your role.',
    ],
    tags: ['personal', 'body shape', 'fits', 'everyday', 'events'],
  },
  {
    id: 'wardrobe-review',
    title: 'Wardrobe Auditing & Capsule Wardrobe',
    summary:
      'Sort through what you already own to build an easy, reliable wardrobe for work and daily life.',
    details: [
      'Decide what to keep, tailor, or set aside so getting dressed takes less time.',
      'Pair existing Western and Indian wear into ready-to-wear combinations that project confidence.',
    ],
    tags: ['closet', 'wardrobe', 'capsule', 'indian wear', 'outfits'],
  },
  {
    id: 'corporate-workshops',
    title: 'Corporate & College Workshops',
    summary:
      'Half-day or 1-day practical sessions on executive presence, etiquette, and career readiness.',
    details: [
      'For banks, wealth managers, corporate teams, and campus-to-corporate students (small groups to 150+ online).',
      'Covers the 7-second first impression, body language, vocal communication, dress code, and fine dining etiquette.',
    ],
    tags: ['office', 'corporate', 'college', 'students', 'interviews', 'group'],
  },
  {
    id: 'online-styling',
    title: 'Online Styling & Coaching Session',
    summary: 'One-on-one image consulting and training over video call from anywhere.',
    details: [
      'Review your body shape, colours, and clothes straight from your phone or laptop.',
      'Available online and in person from Mumbai, Maharashtra.',
    ],
    tags: ['online', 'video', 'virtual', 'remote', 'colours'],
  },
];
