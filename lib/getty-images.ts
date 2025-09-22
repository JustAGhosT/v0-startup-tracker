import { GettyImage, GettyImageSearchParams } from '@/lib/types/poultry';

export class GettyImagesAPI {
  private apiKey: string;
  private baseUrl = 'https://api.gettyimages.com/v3';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchImages(params: GettyImageSearchParams): Promise<GettyImage[]> {
    const searchParams = new URLSearchParams({
      phrase: this.buildQuery(params),
      fields: 'id,title,thumb,preview,display_sizes,keywords,artist,caption',
      sort_order: 'best_match',
      page_size: '20',
      ...(params.orientation && { orientations: params.orientation }),
      ...(params.size && { minimum_size: params.size }),
    });

    try {
      const response = await fetch(`${this.baseUrl}/search/images?${searchParams}`, {
        headers: {
          'Api-Key': this.apiKey,
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Getty Images API error: ${response.status}`);
      }

      const data = await response.json();
      return data.images || [];
    } catch (error) {
      console.error('Getty Images API error:', error);
      return [];
    }
  }

  private buildQuery(params: GettyImageSearchParams): string {
    let query = params.query;

    // Add category-specific terms for better results
    if (params.category) {
      const categoryTerms = {
        poultry: 'chicken rooster hen duck goose turkey',
        farming: 'farm agriculture rural countryside',
        agriculture: 'agricultural farming rural crops',
        rural: 'countryside farm rural landscape',
        livestock: 'animals farm livestock domestic',
      };

      query += ` ${categoryTerms[params.category]}`;
    }

    return query;
  }

  async getImageDetails(imageId: string): Promise<GettyImage | null> {
    try {
      const response = await fetch(`${this.baseUrl}/images/${imageId}`, {
        headers: {
          'Api-Key': this.apiKey,
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Getty Images API error: ${response.status}`);
      }

      const data = await response.json();
      return data.images?.[0] || null;
    } catch (error) {
      console.error('Getty Images API error:', error);
      return null;
    }
  }

  // Mock data for development/testing
  static getMockImages(): GettyImage[] {
    return [
      {
        id: '1',
        title: 'Beautiful Rhode Island Red Chickens',
        thumb: {
          url: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=150&h=150&fit=crop',
          width: 150,
          height: 150,
        },
        preview: {
          url: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=300&fit=crop',
          width: 400,
          height: 300,
        },
        display_sizes: [
          {
            name: 'comp',
            uri: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&h=600&fit=crop',
          },
        ],
        keywords: ['chicken', 'poultry', 'farm', 'red', 'rooster'],
        artist: 'Getty Images',
        caption: 'Rhode Island Red chickens in farmyard setting',
      },
      {
        id: '2',
        title: 'Free Range Chickens in Pasture',
        thumb: {
          url: 'https://images.unsplash.com/photo-1444452451621-cfcb74b84b2e?w=150&h=150&fit=crop',
          width: 150,
          height: 150,
        },
        preview: {
          url: 'https://images.unsplash.com/photo-1444452451621-cfcb74b84b2e?w=400&h=300&fit=crop',
          width: 400,
          height: 300,
        },
        display_sizes: [
          {
            name: 'comp',
            uri: 'https://images.unsplash.com/photo-1444452451621-cfcb74b84b2e?w=800&h=600&fit=crop',
          },
        ],
        keywords: ['chickens', 'free-range', 'pasture', 'organic', 'farm'],
        artist: 'Getty Images',
        caption: 'Free range chickens grazing in green pasture',
      },
    ];
  }
}

// Hook for using Getty Images in React components
export function useGettyImages() {
  const apiKey = process.env.NEXT_PUBLIC_GETTY_IMAGES_API_KEY;

  if (!apiKey) {
    console.warn('Getty Images API key not found, using mock data');
    return {
      searchImages: async (params: GettyImageSearchParams) => GettyImagesAPI.getMockImages(),
      getImageDetails: async (id: string) => GettyImagesAPI.getMockImages()[0] || null,
    };
  }

  const api = new GettyImagesAPI(apiKey);

  return {
    searchImages: (params: GettyImageSearchParams) => api.searchImages(params),
    getImageDetails: (id: string) => api.getImageDetails(id),
  };
}