// Type definitions for PackWise application

export type AirlineCode = 'NK' | 'F9' | 'WN' | 'DL' | 'UA';
export type DestinationTier = 'budget' | 'mid' | 'high';
export type Recommendation = 'BRING' | 'BUY' | 'SKIP';
export type ItemCategory = 'toiletries' | 'clothing' | 'electronics' | 'accessories' | 'sports' | 'food' | 'books' | 'medical' | 'travel-gear' | 'office' | 'baby' | 'outdoor' | 'documents' | 'furniture' | 'misc';

export interface Airline {
  code: AirlineCode;
  name: string;
  personalItemLbs: number;
  carryOnFee: number;
  checkedFee: number;
}

export interface Item {
  id: number;
  name: string;
  category: ItemCategory;
  avgWeightLbs: number;
  basePriceUsd: number;
}

export interface Trip {
  id?: string | number;
  airlineCode: AirlineCode;
  destinationTier: DestinationTier;
  createdAt?: number;
  departureDate?: string;
  returnDate?: string;
  numberOfTravelers?: number;
}

export interface TripItem {
  id?: number;
  tripId: number;
  itemId: number;
  itemName?: string;
  itemWeight?: number;
  customName?: string;
  customWeightLbs?: number;
  recommendation: Recommendation;
  carryCost: number;
  destinationCost: number;
  savings: number;
  priceConfidence?: 'high' | 'medium' | 'low';
  weightConfidence?: 'high' | 'medium' | 'low';
  priceSource?: string;
}

export interface TripAnalysis {
  tripId: number;
  airlineCode: AirlineCode;
  destinationTier: DestinationTier;
  items: TripItem[];
  totalWeight: number;
  totalCarryCost: number;
  totalDestinationCost: number;
  totalSavings: number;
  remainingCapacity: number;
}

export interface DestinationTierInfo {
  tier: DestinationTier;
  multiplier: number;
  examples: string[];
}

export const DESTINATION_TIERS: Record<DestinationTier, DestinationTierInfo> = {
  budget: {
    tier: 'budget',
    multiplier: 1.0,
    examples: ['Boise', 'Oklahoma City', 'Des Moines', 'Wichita', 'Spokane']
  },
  mid: {
    tier: 'mid',
    multiplier: 1.1,
    examples: ['Denver', 'Austin', 'Portland', 'Nashville', 'Charlotte']
  },
  high: {
    tier: 'high',
    multiplier: 1.25,
    examples: ['NYC', 'San Francisco', 'Los Angeles', 'Boston', 'Seattle']
  }
};

export interface AnalyticsEvent {
  eventName: string;
  timestamp: number;
  tripId?: number;
  metadata?: Record<string, unknown>;
}
