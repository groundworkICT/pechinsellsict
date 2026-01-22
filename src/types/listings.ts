// Listing type definitions for future IDX/MLS integration

export interface ListingAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  formatted?: string;
}

export interface Listing {
  id: string;
  mlsNumber?: string;
  address: ListingAddress;
  price: number;
  status: 'active' | 'pending' | 'sold' | 'coming_soon';
  propertyType: 'residential' | 'commercial' | 'land' | 'investment' | 'multi-family';
  bedrooms?: number | null;
  bathrooms?: number | null;
  squareFeet?: number | null;
  lotSize?: string | null;
  yearBuilt?: number | null;
  images: string[];
  primaryImage?: string;
  description?: string;
  features?: string[];
  latitude?: number | null;
  longitude?: number | null;
  url?: string | null;
  daysOnMarket?: number;
  virtualTourUrl?: string;
}

export interface ListingSearchParams {
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  minSquareFeet?: number;
  maxSquareFeet?: number;
  city?: string;
  zip?: string;
  status?: string;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'beds' | 'sqft';
  page?: number;
  limit?: number;
}

export interface ListingSearchResult {
  listings: Listing[];
  total: number;
  page: number;
  totalPages: number;
}

export interface ListingsConfig {
  enabled: boolean;
  provider?: 'idx' | 'mls' | 'custom' | 'none';
  apiEndpoint?: string;
  apiKey?: string;
  placeholderMode: boolean;
}
