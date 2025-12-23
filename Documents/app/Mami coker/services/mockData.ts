import { Freelancer, TradeCategory } from '../types';

export const INITIAL_FREELANCERS: Freelancer[] = [
  {
    id: '1',
    name: 'Tunde Bakare',
    category: TradeCategory.ELECTRICAL,
    description: 'Expert electrician for home wiring and solar installation. 10 years experience.',
    whatsapp: '2348012345678',
    location: 'Lagos Island',
    rating: 4.8,
    reviewCount: 124,
    isVerified: true,
    distance: '2.5 km',
    joinedDate: '2023-01-15'
  },
  {
    id: '2',
    name: 'Nneka Onu',
    category: TradeCategory.BEAUTY,
    description: 'Professional bridal makeup and gele tying. I come to your location.',
    whatsapp: '2348098765432',
    location: 'Ikeja',
    rating: 4.9,
    reviewCount: 89,
    isVerified: true,
    distance: '5.1 km',
    joinedDate: '2023-03-10'
  },
  {
    id: '3',
    name: 'Chinedu Fixes',
    category: TradeCategory.PLUMBING,
    description: 'Emergency plumbing services. Leak detection and pipe repair available 24/7.',
    whatsapp: '2347055555555',
    location: 'Yaba',
    rating: 4.5,
    reviewCount: 42,
    isVerified: false,
    distance: '1.2 km',
    joinedDate: '2023-06-22'
  },
  {
    id: '4',
    name: 'Mama Kudi Catering',
    category: TradeCategory.CATERING,
    description: 'Delicious Jollof rice and local soups for parties and events.',
    whatsapp: '2348122223333',
    location: 'Surulere',
    rating: 5.0,
    reviewCount: 215,
    isVerified: true,
    distance: '3.0 km',
    joinedDate: '2022-11-05'
  },
  {
    id: '5',
    name: 'Emmanuel Codes',
    category: TradeCategory.TECH,
    description: 'Laptop repair, software installation, and website basics.',
    whatsapp: '2349011112222',
    location: 'Computer Village',
    rating: 4.7,
    reviewCount: 15,
    isVerified: true,
    distance: '8.4 km',
    joinedDate: '2024-01-02'
  }
];