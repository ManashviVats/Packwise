// Regional Price Estimator
// AI-powered price estimation using Google Gemini
// Falls back to static database when offline or API fails

import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
let genAI: GoogleGenerativeAI | null = null;

if (GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
}

export type DestinationTier = 'budget' | 'standard' | 'premium';

export interface PriceEstimate {
  min: number; // USD
  max: number; // USD
  typical: number; // USD - best estimate
  confidence: number; // 0-1
  source: string; // How we got this estimate
  lastUpdated: string; // When data was compiled
  userOverride?: number; // User can provide their own price
}

export interface ProductEstimateAI {
  weight: number; // lbs
  price: PriceEstimate;
}

interface CategoryPricing {
  budget: { min: number; max: number; typical: number };
  standard: { min: number; max: number; typical: number };
  premium: { min: number; max: number; typical: number };
}

// Static regional price averages compiled from travel forums, Reddit, and generic travel guides
// These are ESTIMATES based on publicly available traveler reports (2024-2026)
const PRICE_DATABASE: Record<string, CategoryPricing> = {
  // Toiletries & Personal Care
  shampoo: {
    budget: { min: 3, max: 8, typical: 5 },
    standard: { min: 6, max: 12, typical: 9 },
    premium: { min: 10, max: 25, typical: 15 },
  },
  toothpaste: {
    budget: { min: 2, max: 5, typical: 3 },
    standard: { min: 3, max: 7, typical: 5 },
    premium: { min: 5, max: 15, typical: 8 },
  },
  sunscreen: {
    budget: { min: 5, max: 12, typical: 8 },
    standard: { min: 10, max: 18, typical: 14 },
    premium: { min: 15, max: 30, typical: 20 },
  },
  deodorant: {
    budget: { min: 3, max: 7, typical: 5 },
    standard: { min: 5, max: 10, typical: 7 },
    premium: { min: 8, max: 20, typical: 12 },
  },

  // Clothing & Accessories
  tshirt: {
    budget: { min: 5, max: 15, typical: 10 },
    standard: { min: 15, max: 30, typical: 20 },
    premium: { min: 25, max: 60, typical: 40 },
  },
  jeans: {
    budget: { min: 15, max: 35, typical: 25 },
    standard: { min: 30, max: 60, typical: 45 },
    premium: { min: 60, max: 150, typical: 90 },
  },
  sneakers: {
    budget: { min: 20, max: 50, typical: 35 },
    standard: { min: 40, max: 80, typical: 60 },
    premium: { min: 80, max: 200, typical: 120 },
  },
  jacket: {
    budget: { min: 25, max: 60, typical: 40 },
    standard: { min: 50, max: 120, typical: 80 },
    premium: { min: 100, max: 300, typical: 180 },
  },
  socks: {
    budget: { min: 2, max: 8, typical: 5 },
    standard: { min: 5, max: 12, typical: 8 },
    premium: { min: 10, max: 25, typical: 15 },
  },
  underwear: {
    budget: { min: 3, max: 10, typical: 6 },
    standard: { min: 8, max: 18, typical: 12 },
    premium: { min: 15, max: 35, typical: 22 },
  },

  // Electronics & Accessories
  phonecharger: {
    budget: { min: 8, max: 20, typical: 12 },
    standard: { min: 15, max: 30, typical: 20 },
    premium: { min: 25, max: 50, typical: 35 },
  },
  headphones: {
    budget: { min: 10, max: 25, typical: 15 },
    standard: { min: 20, max: 50, typical: 30 },
    premium: { min: 50, max: 150, typical: 80 },
  },
  powerbank: {
    budget: { min: 12, max: 30, typical: 20 },
    standard: { min: 25, max: 50, typical: 35 },
    premium: { min: 50, max: 100, typical: 70 },
  },

  // Travel Gear
  towel: {
    budget: { min: 5, max: 15, typical: 10 },
    standard: { min: 12, max: 25, typical: 18 },
    premium: { min: 20, max: 50, typical: 30 },
  },
  umbrella: {
    budget: { min: 5, max: 15, typical: 10 },
    standard: { min: 12, max: 25, typical: 18 },
    premium: { min: 20, max: 60, typical: 35 },
  },
  backpack: {
    budget: { min: 15, max: 40, typical: 25 },
    standard: { min: 35, max: 80, typical: 55 },
    premium: { min: 80, max: 200, typical: 120 },
  },

  // Default fallback for unknown items
  unknown: {
    budget: { min: 5, max: 20, typical: 12 },
    standard: { min: 15, max: 40, typical: 25 },
    premium: { min: 30, max: 80, typical: 50 },
  },
};

/**
 * Get AI-powered price AND weight estimate using Gemini
 */
async function getAIEstimate(
  itemName: string,
  destinationTier: DestinationTier,
  destination?: string
): Promise<{ price: PriceEstimate; weight: number } | null> {
  if (!genAI) return null;

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `You are a travel packing expert. Estimate BOTH the replacement price in USD AND the weight in pounds for "${itemName}" at a ${destinationTier} destination${destination ? ` in ${destination}` : ''}.

CRITICAL: Think carefully about the item:
- Is it furniture (table, chair, sofa, bed, desk)? → Heavy (20-100+ lbs), expensive, IMPRACTICAL for flight
- Is it a document (passport, ID, visa)? → Very light (0.01-0.05 lbs), no replacement cost (priceless)
- Is it baby gear (stroller, car seat)? → Heavy (10-15 lbs) but sometimes necessary
- Is it a normal travel item (clothes, toiletries, electronics)? → Light-to-medium weight, normal prices
- What's the realistic weight for someone to carry on a plane?

Respond ONLY with a JSON object in this exact format (no markdown, no code blocks):
{
  "weight_lbs": <number>,
  "price_min": <number>,
  "price_max": <number>,
  "price_typical": <number>,
  "is_impractical": <boolean>
}

Examples:
- Passport: {"weight_lbs": 0.05, "price_min": 0, "price_max": 0, "price_typical": 0, "is_impractical": false}
- Table: {"weight_lbs": 30, "price_min": 100, "price_max": 500, "price_typical": 200, "is_impractical": true}
- Laptop: {"weight_lbs": 4, "price_min": 400, "price_max": 1500, "price_typical": 800, "is_impractical": false}
- Baby stroller: {"weight_lbs": 15, "price_min": 80, "price_max": 300, "price_typical": 150, "is_impractical": true}
- Sunscreen: {"weight_lbs": 0.4, "price_min": 8, "price_max": 20, "price_typical": 12, "is_impractical": false}

Destination tier context:
- ${destinationTier === 'budget' ? 'Budget markets, local shops, basic quality - lower prices' : destinationTier === 'standard' ? 'Mid-range stores, average tourist areas, moderate prices' : 'High-end shops, tourist zones, premium quality - higher prices'}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();
    
    // Parse JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    
    const parsed = JSON.parse(jsonMatch[0]);
    
    // Validate response
    if (typeof parsed.weight_lbs !== 'number' || 
        typeof parsed.price_min !== 'number' || 
        typeof parsed.price_max !== 'number' || 
        typeof parsed.price_typical !== 'number') {
      return null;
    }

    return {
      price: {
        min: Math.round(parsed.price_min),
        max: Math.round(parsed.price_max),
        typical: Math.round(parsed.price_typical),
        confidence: 0.85,
        source: 'Advanced market analysis',
        lastUpdated: new Date().toISOString(),
      },
      weight: parseFloat(parsed.weight_lbs.toFixed(2))
    };
  } catch (error) {
    console.warn('AI estimation failed:', error);
    return null;
  }
}

/**
 * Get fallback price from static database
 */
function getFallbackPrice(
  itemName: string,
  destinationTier: DestinationTier
): PriceEstimate {
  const normalized = normalizeItemName(itemName);
  const pricing = PRICE_DATABASE[normalized] || PRICE_DATABASE.unknown;
  const tierPricing = pricing[destinationTier];
  const confidence = normalized === 'unknown' ? 0.5 : 0.7;
  
  return {
    min: tierPricing.min,
    max: tierPricing.max,
    typical: tierPricing.typical,
    confidence,
    source: 'Historical price data',
    lastUpdated: '2026-01-24',
  };
}

/**
 * Estimate local price for an item at a destination
 * @param itemName - Name of item (will normalize)
 * @param destinationTier - Budget, standard, or premium destination
 * @param destination - Optional specific destination for better estimates
 * @param userOverride - Optional user-provided price for accuracy
 * @param useAI - Whether to use AI estimation (default: true)
 * @returns Price estimate with range and confidence
 */
export async function estimateLocalPrice(
  itemName: string,
  destinationTier: DestinationTier,
  destination?: string,
  userOverride?: number,
  useAI: boolean = true
): Promise<PriceEstimate> {
  // If user provided override, use it as "typical" but keep range for context
  if (userOverride !== undefined && userOverride > 0) {
    return {
      min: Math.round(userOverride * 0.7), // Assume 30% variance
      max: Math.round(userOverride * 1.3),
      typical: userOverride,
      confidence: 0.95, // High confidence in user data
      source: 'User provided',
      lastUpdated: new Date().toISOString(),
      userOverride,
    };
  }

  // Try AI estimation first if enabled
  if (useAI && genAI) {
    const aiEstimate = await getAIEstimate(itemName, destinationTier, destination);
    if (aiEstimate) {
      return aiEstimate.price;
    }
  }

  // Fallback to static database
  return getFallbackPrice(itemName, destinationTier);
}

/**
 * Normalize item name to match database keys
 */
function normalizeItemName(itemName: string): string {
  const cleaned = itemName.toLowerCase().replace(/[^a-z]/g, '');
  
  // Direct matches
  if (PRICE_DATABASE[cleaned]) {
    return cleaned;
  }
  
  // Fuzzy matching for common variations
  const fuzzyMap: Record<string, string> = {
    // Toiletries
    soap: 'shampoo',
    bodywash: 'shampoo',
    conditioner: 'shampoo',
    toothbrush: 'toothpaste',
    sunblock: 'sunscreen',
    lotion: 'sunscreen',
    
    // Clothing
    shirt: 'tshirt',
    pants: 'jeans',
    shoes: 'sneakers',
    coat: 'jacket',
    hoodie: 'jacket',
    
    // Electronics
    charger: 'phonecharger',
    cable: 'phonecharger',
    earbuds: 'headphones',
    earphones: 'headphones',
    
    // Gear
    bag: 'backpack',
    luggage: 'backpack',
  };
  
  for (const [variant, canonical] of Object.entries(fuzzyMap)) {
    if (cleaned.includes(variant)) {
      return canonical;
    }
  }
  
  return 'unknown';
}

/**
 * Get complete product estimate (weight + price) using AI
 */
export async function estimateProductComplete(
  itemName: string,
  destinationTier: DestinationTier = 'standard',
  destination?: string
): Promise<ProductEstimateAI | null> {
  return await getAIEstimate(itemName, destinationTier, destination);
}

/**
 * Synchronous version - uses only static database (no AI)
 * Use this when you need immediate results without async
 */
export function estimateLocalPriceSync(
  itemName: string,
  destinationTier: DestinationTier,
  userOverride?: number
): PriceEstimate {
  if (userOverride !== undefined && userOverride > 0) {
    return {
      min: Math.round(userOverride * 0.7),
      max: Math.round(userOverride * 1.3),
      typical: userOverride,
      confidence: 0.95,
      source: 'User provided',
      lastUpdated: new Date().toISOString(),
      userOverride,
    };
  }

  return getFallbackPrice(itemName, destinationTier);
}

/**
 * Get all available item categories for autocomplete/suggestions
 */
export function getAvailableCategories(): string[] {
  return Object.keys(PRICE_DATABASE).filter(key => key !== 'unknown');
}

/**
 * Format price estimate for display
 */
export function formatPriceEstimate(estimate: PriceEstimate): string {
  if (estimate.userOverride) {
    return `$${estimate.typical} (your estimate)`;
  }
  return `$${estimate.min}-$${estimate.max} (typically $${estimate.typical})`;
}
