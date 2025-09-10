export interface GameSearchParams {
  q?: string;
  categories?: string[];
  developers?: string[];
  publishers?: string[];
  platforms?: string[];
  minPrice?: string;
  maxPrice?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface StrapiImage {
  data: {
    attributes: {
      url: string;
      alternativeText?: string;
    };
  } | null;
}

export interface StrapiImageGallery {
  data: Array<{
    attributes: {
      url: string;
      alternativeText?: string;
    };
  }>;
}

export interface StrapiEntity {
  data: Array<{
    attributes: {
      name: string;
      slug: string;
    };
  }>;
}

export interface Game {
  id: string;
  attributes: {
    name: string;
    slug: string;
    price: number;
    description: string;
    short_description: string;
    release_date: string;
    rating: string;
    cover: StrapiImage;
    gallery: StrapiImageGallery;
    developers: StrapiEntity;
    publishers: StrapiEntity;
    categories: StrapiEntity;
    platforms: StrapiEntity;
  };
}

export interface SearchGame {
  id: number;
  name: string;
  short_description: string;
  price: number;
  cover: string;
  slug: string;
}

export interface SearchGameResponse {
  data: SearchGame[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface GamesResponse {
  games: {
    data: Game[];
    meta: {
      pagination: {
        page: number;
        pageSize: number;
        pageCount: number;
        total: number;
      };
    };
  };
}

export interface GameResponse {
  game: {
    data: Game;
  };
}

export interface FilterOption {
  id: number;
  name: string;
  slug: string;
}

export interface GetFiltersResponse {
  data: {
    categories: FilterOption[];
    platforms: FilterOption[];
    publishers: FilterOption[];
  };
}
