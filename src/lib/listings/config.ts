// Listing integration configuration
import { ListingsConfig } from '@/types/listings';

export const listingsConfig: ListingsConfig = {
  enabled: false,
  provider: 'none',
  placeholderMode: true,
  // These will be configured when IDX integration is ready
  apiEndpoint: undefined,
  apiKey: undefined,
};

export function isListingsEnabled(): boolean {
  return listingsConfig.enabled && !listingsConfig.placeholderMode;
}
