export interface PoultryBreed {
  id: string;
  name: string;
  category: 'chicken' | 'duck' | 'goose' | 'turkey' | 'guinea-fowl' | 'pigeon';
  description: string;
  characteristics: string[];
  weight: {
    male: string;
    female: string;
  };
  eggProduction?: string;
  temperament: string;
  imageUrl?: string;
  standardUrl?: string;
}

export interface Show {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  registrationDeadline: string;
  contactInfo: string;
  categories: string[];
  imageUrl?: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location: string;
  membershipType: 'individual' | 'family' | 'junior' | 'life';
  joinDate: string;
  specialties: string[];
}

export interface Event {
  id: string;
  title: string;
  type: 'show' | 'meeting' | 'workshop' | 'social';
  date: string;
  location: string;
  description: string;
  imageUrl?: string;
  registrationRequired: boolean;
  contactPerson?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'guide' | 'standard' | 'handbook' | 'video' | 'article';
  category: string;
  description: string;
  url?: string;
  downloadUrl?: string;
  author?: string;
  publishDate: string;
  imageUrl?: string;
}

export interface GettyImageSearchParams {
  query: string;
  category?: 'poultry' | 'farming' | 'agriculture' | 'rural' | 'livestock';
  orientation?: 'horizontal' | 'vertical' | 'square';
  size?: 'small' | 'medium' | 'large' | 'x_large';
  license?: 'royalty_free' | 'rights_managed';
}

export interface GettyImage {
  id: string;
  title: string;
  thumb: {
    url: string;
    width: number;
    height: number;
  };
  preview: {
    url: string;
    width: number;
    height: number;
  };
  display_sizes: {
    name: string;
    uri: string;
  }[];
  keywords: string[];
  artist: string;
  caption: string;
}