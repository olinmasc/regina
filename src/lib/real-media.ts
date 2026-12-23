export type WorkshopCategory = 'Keynotes & Talks' | 'Team Workshops' | 'Community';

export interface RealPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  summary: string;
  details: string;
  category?: WorkshopCategory;
  tags?: string[];
}

export const REGINA_PORTRAIT: RealPhoto = {
  id: 'regina-hero',
  src: '/images/regina-hero.jpg',
  alt: 'Regina Pinto',
  title: 'Regina Pinto',
  summary: 'Personal stylist and image consultant.',
  details:
    'Helps individuals, teams, and students dress with confidence and clarity.',
  tags: ['portrait', 'regina', 'stylist'],
};

export const REAL_WORKSHOPS: RealPhoto[] = [
  {
    id: 'auditorium-keynote',
    src: '/images/sessions/auditorium-keynote.jpg',
    alt: 'Regina Pinto standing in the center aisle of a full auditorium',
    title: 'Auditorium Talk on Professional Presence',
    summary: 'Large group session on dressing well and body language.',
    details:
      'Focused on practical clothing choices, posture, and how to make a calm, confident impression in professional settings.',
    category: 'Keynotes & Talks',
    tags: ['auditorium', 'talk', 'keynote', 'body language', 'presence'],
  },
  {
    id: 'first-impressions-talk',
    src: '/images/sessions/first-impressions-talk.jpg',
    alt: 'Regina Pinto presenting a Good First Impressions slide in a classroom',
    title: 'Good First Impressions Session',
    summary: 'Classroom talk on making a strong first impression.',
    details:
      'Covered how neat fit, colour choices, and simple grooming habits shape how others read your confidence.',
    category: 'Keynotes & Talks',
    tags: ['first impressions', 'grooming', 'colour', 'classroom', 'talk'],
  },
  {
    id: 'corporate-huddle',
    src: '/images/sessions/corporate-huddle.jpg',
    alt: 'Regina Pinto with a corporate team after a group workshop',
    title: 'Office Team Image Workshop',
    summary: 'Small group styling and workwear session for office teams.',
    details:
      'Practical tips on smart office outfits, dressing for client meetings, and mixing colours easily.',
    category: 'Team Workshops',
    tags: ['office', 'team', 'corporate', 'workwear', 'meetings'],
  },
  {
    id: 'executive-classroom',
    src: '/images/sessions/executive-classroom.jpg',
    alt: 'Regina Pinto speaking to seated students in a training room',
    title: 'Interactive Classroom Training',
    summary: 'Group session on everyday communication and neat dressing.',
    details:
      'Walked through real outfit examples and answered questions on interviews and workplace dress codes.',
    category: 'Team Workshops',
    tags: ['students', 'classroom', 'interviews', 'dress code', 'training'],
  },
  {
    id: 'community-workshop',
    src: '/images/sessions/community-workshop.jpg',
    alt: 'Regina Pinto with participants at a community styling workshop',
    title: 'Community Styling & Confidence Session',
    summary: 'Friendly workshop focused on confidence and self-presentation.',
    details:
      'Shared simple, affordable ways to dress comfortably and feel proud in interviews and daily life.',
    category: 'Community',
    tags: ['community', 'confidence', 'affordable', 'everyday', 'workshop'],
  },
];
