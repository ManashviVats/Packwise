// Weight Tax Engine - Core calculation logic for PackWise

import { Airline, Item, TripItem, Recommendation, DestinationTier, DESTINATION_TIERS } from '@/models/types';

/**
 * Calculate marginal baggage cost of adding an item
 * This calculates what additional fee you'd pay by including this item
 * 
 * Key insight: If you're under the free allowance, adding an item that pushes you over
 * means YOU pay the full carry-on fee. If you're already over, the marginal cost is 
 * proportional to the item's weight.
 */
export function calculateBaggageFee(
  itemWeightLbs: number,
  airline: Airline,
  totalCurrentWeightLbs: number
): number {
  const totalWeightIfAdded = totalCurrentWeightLbs + itemWeightLbs;
  const wasUnderLimit = totalCurrentWeightLbs <= airline.personalItemLbs;
  const willBeOverLimit = totalWeightIfAdded > airline.personalItemLbs;
  
  // Case 1: Adding this item keeps us under the free allowance → $0 cost
  if (!willBeOverLimit) {
    return 0;
  }

  // Case 2: We were under, but this item pushes us over → This item triggers the full carry-on fee
  if (wasUnderLimit && willBeOverLimit && airline.carryOnFee > 0) {
    return airline.carryOnFee;
  }

  // Case 3: We're already over the limit → Calculate proportional cost
  // If already paying carry-on fee, each additional pound costs proportionally
  if (!wasUnderLimit && airline.carryOnFee > 0) {
    // Assume average carry-on capacity is ~20 lbs beyond personal item
    const excessCapacity = 20;
    const costPerPound = airline.carryOnFee / excessCapacity;
    return itemWeightLbs * costPerPound;
  }

  return 0;
}

/**
 * Calculate carry cost = ONLY the baggage fee to transport the item
 * This represents the cost of bringing an item you already own
 * We assume you already have the item, so we only consider transportation cost
 */
export function calculateCarryCost(
  itemWeightLbs: number,
  airline: Airline,
  totalCurrentWeightLbs: number
): number {
  // Carry cost is ONLY the baggage fee (you already own the item)
  return calculateBaggageFee(itemWeightLbs, airline, totalCurrentWeightLbs);
}

/**
 * Calculate destination cost based on base price and tier multiplier
 * Now considers item category - some items cheaper locally, some more expensive
 */
export function calculateDestinationCost(
  basePrice: number,
  destinationTier: DestinationTier,
  category?: string
): number {
  const multiplier = DESTINATION_TIERS[destinationTier].multiplier;
  
  // Categories that are typically CHEAPER or SAME at destination (travel-friendly)
  const cheaperAtDestination = [
    'toiletries', 'food', 'medical', 'books', 'office'
  ];
  
  // Categories that are typically MORE EXPENSIVE at destination (tourist pricing, specialty)
  const expensiveAtDestination = [
    'electronics', 'accessories', 'sports', 'outdoor', 'travel-gear'
  ];
  
  // Apply category-specific pricing logic
  if (category && cheaperAtDestination.includes(category)) {
    // These items are often available cheap locally or at convenience stores
    // Apply a discount (0.7-0.9 range depending on tier)
    const localDiscount = destinationTier === 'high' ? 0.9 : destinationTier === 'mid' ? 0.8 : 0.7;
    return basePrice * localDiscount;
  }
  
  if (category && expensiveAtDestination.includes(category)) {
    // Electronics and specialty gear often more expensive at tourist areas
    // Apply markup (1.2-1.5 range)
    const touristMarkup = destinationTier === 'high' ? 1.4 : destinationTier === 'mid' ? 1.2 : 1.1;
    return basePrice * touristMarkup;
  }
  
  // Default: clothing and other items use standard tier multiplier
  return basePrice * multiplier;
}

/**
 * Check if an item is impractical to bring on a flight
 * These items should always be SKIP regardless of cost
 */
export function isImpracticalItem(item: Item): boolean {
  // Documents should NEVER be skipped - always BRING
  if (item.category === 'documents') {
    return false; // Not impractical, actually essential
  }
  
  // Furniture should ALWAYS be skipped - too big/heavy for flight
  if (item.category === 'furniture') {
    return true;
  }
  
  const impracticalKeywords = [
    'sofa', 'couch', 'bed', 'mattress', 'furniture', 
    'table', 'desk', 'chair', 'dresser', 'cabinet',
    'refrigerator', 'fridge', 'freezer', 'washer', 'dryer', 'dishwasher',
    'tv', 'television', 'monitor', 'bicycle', 'bike',
    'lamp', 'rug', 'carpet', 'curtain', 'bookshelf',
    'vacuum'
  ];
  
  const itemNameLower = item.name.toLowerCase();
  const hasImpracticalKeyword = impracticalKeywords.some(keyword => 
    itemNameLower.includes(keyword)
  );
  
  // CRITICAL: Anything over 15 lbs is too heavy for practical carry-on
  // Even if airline allows more, one item shouldn't dominate entire baggage
  const isTooHeavyForCarryOn = item.avgWeightLbs > 15;
  
  // Items that are both heavy AND large should definitely be skipped
  const isHeavyAndExpensive = item.avgWeightLbs > 8 && item.basePriceUsd > 200;
  
  return hasImpracticalKeyword || isTooHeavyForCarryOn || isHeavyAndExpensive;
}

/**
 * Get recommendation based on price arbitrage and carry cost
 * Now smarter about individual items vs full baggage analysis
 * Priority:
 * 0. Documents must ALWAYS be BRING (never skip essential docs)
 * 1. Check if item is physically impractical (furniture, too heavy)
 * 2. Check price arbitrage (destination significantly cheaper?)
 * 3. Consider value-to-weight ratio for cheap, heavy items
 * 4. Smart analysis considering item is part of total luggage, not entire bag
 */
export function getRecommendation(
  carryCost: number,
  destinationCost: number,
  basePrice: number,
  item?: Item
): Recommendation {
  // Step 0: Documents must ALWAYS be brought
  if (item?.category === 'documents') {
    return 'BRING'; // Essential - never skip documents!
  }
  
  // Step 1: Check if item is impractical to bring (furniture, large items)
  if (item && isImpracticalItem(item)) {
    return 'SKIP'; // Don't bring furniture or bulky items!
  }
  
  // Step 2: Check Price Arbitrage FIRST - if destination is cheaper, recommend BUY
  // Toiletries, food, medical items are often cheaper locally
  if (destinationCost < basePrice * 0.85) {
    return 'BUY'; // Cheaper locally - save money!
  }
  
  // Step 3: For cheap items (<$15) that are heavy relative to value, recommend BUY
  // Even if carry cost is $0, save baggage space for valuable items
  if (item && basePrice < 15 && item.avgWeightLbs > 0.3) {
    const valueToWeightRatio = basePrice / item.avgWeightLbs;
    // If item is worth less than $30 per pound, buy it there
    if (valueToWeightRatio < 30) {
      return 'BUY'; // Low-value, heavy item - buy locally to save space
    }
  }
  
  // Step 4: SKIP if both options are very expensive
  // This means don't bring it AND don't buy it - you don't need it
  if (destinationCost > 50 && carryCost > 50) {
    return 'SKIP';
  }
  
  // Step 5: If carry cost is significantly cheaper, BRING
  if (carryCost < destinationCost * 0.5) {
    return 'BRING';
  }
  
  // Step 6: Default comparison
  if (carryCost <= destinationCost) {
    return 'BRING';
  }
  
  // BUY if destination cost is cheaper
  return 'BUY';
}

/**
 * Calculate savings amount
 */
export function calculateSavings(
  recommendation: Recommendation,
  carryCost: number,
  destinationCost: number
): number {
  switch (recommendation) {
    case 'BRING':
      return destinationCost - carryCost; // Save by bringing vs buying there
    case 'BUY':
      return carryCost - destinationCost; // Save by buying vs bringing
    case 'SKIP':
      return Math.min(carryCost, destinationCost); // Save by not getting it at all
    default:
      return 0;
  }
}

/**
 * Analyze a single item for a trip
 */
export function analyzeItem(
  item: Item,
  airline: Airline,
  destinationTier: DestinationTier,
  tripId: number,
  totalCurrentWeightLbs: number = 0
): TripItem {
  const carryCost = calculateCarryCost(item.avgWeightLbs, airline, totalCurrentWeightLbs);
  const destinationCost = calculateDestinationCost(item.basePriceUsd, destinationTier, item.category);
  const recommendation = getRecommendation(carryCost, destinationCost, item.basePriceUsd, item);
  const savings = calculateSavings(recommendation, carryCost, destinationCost);

  return {
    tripId,
    itemId: item.id,
    recommendation,
    carryCost,
    destinationCost,
    savings
  };
}

/**
 * Calculate total analysis for multiple items
 */
export function calculateTripAnalysis(
  items: (Item & { weight?: number })[],
  airline: Airline,
  destinationTier: DestinationTier
): {
  totalWeight: number;
  totalCarryCost: number;
  totalDestinationCost: number;
  totalSavings: number;
  weightWarning: string | null;
} {
  let totalWeight = 0;
  let totalCarryCost = 0;
  let totalDestinationCost = 0;
  let totalSavings = 0;

  for (const item of items) {
    const weight = item.weight || item.avgWeightLbs;
    totalWeight += weight;

    const carryCost = calculateCarryCost(weight, airline, totalWeight - weight);
    const destinationCost = calculateDestinationCost(item.basePriceUsd, destinationTier, item.category);
    
    totalCarryCost += carryCost;
    totalDestinationCost += destinationCost;

    const recommendation = getRecommendation(carryCost, destinationCost, item.basePriceUsd, item);
    totalSavings += calculateSavings(recommendation, carryCost, destinationCost);
  }

  let weightWarning: string | null = null;
  if (totalWeight > airline.personalItemLbs) {
    const excessWeight = (totalWeight - airline.personalItemLbs).toFixed(2);
    weightWarning = `⚠️ You're ${excessWeight} lbs over the limit. May incur $${airline.carryOnFee} fee.`;
  } else {
    const remainingCapacity = (airline.personalItemLbs - totalWeight).toFixed(2);
    if (parseFloat(remainingCapacity) < 1) {
      weightWarning = `⚠️ Only ${remainingCapacity} lbs remaining capacity.`;
    }
  }

  return {
    totalWeight,
    totalCarryCost,
    totalDestinationCost,
    totalSavings,
    weightWarning
  };
}

/**
 * Get weight per pound fee for an airline
 */
export function getWeightPoundFee(airline: Airline): number {
  if (airline.carryOnFee === 0) {
    return 0;
  }
  // Average of 20-30 lbs might trigger fee, assume average bag is 25 lbs
  return airline.carryOnFee / 25;
}

/**
 * Get remaining weight capacity for an airline
 */
export function getRemainingCapacity(airline: Airline, currentWeightLbs: number): number {
  return Math.max(0, airline.personalItemLbs - currentWeightLbs);
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Format weight for display
 */
export function formatWeight(lbs: number): string {
  return `${lbs.toFixed(2)} lbs`;
}
