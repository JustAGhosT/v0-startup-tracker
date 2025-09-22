import { PoultryBreed } from '@/lib/types/poultry';

export const poultryBreeds: PoultryBreed[] = [
  {
    id: 'rhode-island-red',
    name: 'Rhode Island Red',
    category: 'chicken',
    description: 'A hardy, dual-purpose breed known for excellent egg production and meat quality. Developed in Rhode Island and Massachusetts in the mid-1800s.',
    characteristics: [
      'Excellent egg layers',
      'Hardy in cold weather',
      'Good foragers',
      'Calm temperament',
      'Rust-colored plumage'
    ],
    weight: {
      male: '3.9kg',
      female: '2.9kg'
    },
    eggProduction: '250-300 brown eggs per year',
    temperament: 'Calm and friendly',
    imageUrl: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=300&fit=crop'
  },
  {
    id: 'leghorn',
    name: 'White Leghorn',
    category: 'chicken',
    description: 'An outstanding egg-laying breed originating from Italy. Known for their prolific white egg production and active nature.',
    characteristics: [
      'Exceptional egg production',
      'Active and alert',
      'Heat tolerant',
      'Good feed conversion',
      'White plumage'
    ],
    weight: {
      male: '2.7kg',
      female: '2.0kg'
    },
    eggProduction: '280-320 white eggs per year',
    temperament: 'Active and sometimes flighty',
    imageUrl: 'https://images.unsplash.com/photo-1444452451621-cfcb74b84b2e?w=400&h=300&fit=crop'
  },
  {
    id: 'brahma',
    name: 'Brahma',
    category: 'chicken',
    description: 'A large, docile breed originally from Asia. Known as the "King of Chickens" due to their impressive size and gentle nature.',
    characteristics: [
      'Large body size',
      'Feathered feet',
      'Cold hardy',
      'Gentle temperament',
      'Good meat production'
    ],
    weight: {
      male: '4.5kg',
      female: '3.6kg'
    },
    eggProduction: '150-200 brown eggs per year',
    temperament: 'Docile and gentle',
    imageUrl: 'https://images.unsplash.com/photo-1612024056542-5ad670ba7f8d?w=400&h=300&fit=crop'
  },
  {
    id: 'wyandotte',
    name: 'Silver Laced Wyandotte',
    category: 'chicken',
    description: 'A beautiful dual-purpose breed with distinctive laced plumage pattern. Developed in the United States in the 1870s.',
    characteristics: [
      'Distinctive laced plumage',
      'Good egg and meat production',
      'Cold hardy',
      'Broody tendencies',
      'Rose comb'
    ],
    weight: {
      male: '3.9kg',
      female: '2.7kg'
    },
    eggProduction: '200-240 brown eggs per year',
    temperament: 'Friendly and docile',
    imageUrl: 'https://images.unsplash.com/photo-1583479962819-1f9c72d27e50?w=400&h=300&fit=crop'
  },
  {
    id: 'pekin-duck',
    name: 'Pekin Duck',
    category: 'duck',
    description: 'A large domestic duck breed, raised primarily for meat production. Originally from China, now popular worldwide.',
    characteristics: [
      'Fast growth rate',
      'White plumage',
      'Good meat production',
      'Hardy breed',
      'Orange bills and feet'
    ],
    weight: {
      male: '4.1kg',
      female: '3.6kg'
    },
    temperament: 'Calm and easy to handle',
    imageUrl: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop'
  },
  {
    id: 'khaki-campbell',
    name: 'Khaki Campbell',
    category: 'duck',
    description: 'An exceptional egg-laying duck breed developed in England. Known for their prolific egg production and active foraging.',
    characteristics: [
      'Outstanding egg production',
      'Active foragers',
      'Hardy breed',
      'Khaki-colored plumage',
      'Good mothering instincts'
    ],
    weight: {
      male: '2.5kg',
      female: '2.0kg'
    },
    eggProduction: '280-340 eggs per year',
    temperament: 'Active and alert',
    imageUrl: 'https://images.unsplash.com/photo-1518843875459-f738682238a6?w=400&h=300&fit=crop'
  },
  {
    id: 'toulouse-goose',
    name: 'Toulouse Goose',
    category: 'goose',
    description: 'A large French goose breed, originally from Toulouse. Known for their size and quality meat production.',
    characteristics: [
      'Large body size',
      'Gray plumage',
      'Good meat quality',
      'Calm temperament',
      'Dewlap under chin'
    ],
    weight: {
      male: '12kg',
      female: '9kg'
    },
    temperament: 'Calm and docile',
    imageUrl: 'https://images.unsplash.com/photo-1551522435-a13afa10f103?w=400&h=300&fit=crop'
  },
  {
    id: 'broad-breasted-white-turkey',
    name: 'Broad Breasted White Turkey',
    category: 'turkey',
    description: 'The most common commercial turkey breed, developed for efficient meat production with broad breast development.',
    characteristics: [
      'Fast growth rate',
      'Broad breast',
      'White plumage',
      'Good feed conversion',
      'Commercial strain'
    ],
    weight: {
      male: '18kg',
      female: '10kg'
    },
    temperament: 'Generally calm',
    imageUrl: 'https://images.unsplash.com/photo-1574224344274-87536e1b8faf?w=400&h=300&fit=crop'
  }
];