export interface PexelsPhoto {
  id: number;
  alt: string;
  photographer: string;
  src: {
    medium: string;
    large: string;
  };
}

export interface PexelsResponse {
  page: number;
  per_page: number;
  photos: PexelsPhoto[];
  total_results: number;
}
