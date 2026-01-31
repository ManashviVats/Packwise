// Weight Tax Engine v2 - Range-Based Realistic Calculations
// Backward compatible with existing code, but adds uncertainty modeling

import { 
  Airline, 
  Item, 
  TripItem, 
  Recommendation, 
  DestinationTier, 
  DESTINATION_TIERS 
} from '@/models/types';
import { classifyWeightRisk, RiskAssessment } from '@/models/riskClassifier';
import { getAirlinePolicy } from '@/models/airlinePolicies';
import { FareClass } from '@/models/fareClassModifiers';

// Extended types for range-based calculations
export interface CostRange {
  min: number;
  max: number;
  likely: number;
}

export interface EnhancedTripItem extends TripItem {
  // Range-based costs
  carryFeeRange?: CostRange;
  destinationPriceRange?: CostRange;
  
  // Risk assessment
  risk?: RiskAssessment;
  confidence?: number; // 0-1
  
  // Explanations
  explanation?: string;
  reasoning?: string[];
  worstCase?: string;
}

/**
 * Calculate baggage fee (legacy interface, returns single value)
 * Kept for backward compatibility
 */
export function calculateBaggageFee(
  itemWeightLbs: number,
  airline: Airline,
  totalCurrentWeightLbs: number
): number {
  const totalWeightIfAdded = totalCurrentWeightLbs + itemWeightLbs;
  
  if (totalWeightIfAdded <= airline.personalItemLbs) {
    return 0;
  }

  const excessWeight = Math.max(0, itemWeightLbs - (airline.personalItemLbs - totalCurrentWeightLbs));
  
  if (excessWeight > 0 && airline.carryOnFee > 0) {
    return airline.carryOnFee;
  }

  return 0;
}

/**
 * Calculate baggage fee WITH RANGE (new realistic version)
 * Returns min/max/likely cost based on airline policy enforcement
 */
export function calculateBaggageFeeRange(
  itemWeightKg: number,
  airlineCode: string,
  fareClass: FareClass = 'economy'
): CostRange {
  const policy = getAirlinePolicy(airlineCode);
  
  if (!policy) {
    // Fallback to simple estimate if policy not found
    return { min: 0, max: 100, likely: 50 };
  }

  // Get risk assessment
  const risk = classifyWeightRisk(itemWeightKg, policy, fareClass, 'carryon');

  return {
    min: risk.likelyFee.min,
    max: risk.worstCaseFee.max,
    likely: Math.round((risk.likelyFee.min + risk.likelyFee.max) / 2),
  };
}

/**
 * Calculate carry cost (legacy interface)
 */
export function calculateCarryCost(
  itemBasePrice: number,
  itemWeightLbs: number,
  airline: Airline,
  totalCurrentWeightLbs: number
): number {
  const baggageFee = calculateBaggageFee(itemWeightLbs, airline, totalCurrentWeightLbs);
  return itemBasePrice + baggageFee;
}

/**
 * Calculate destination cost (legacy interface)
 */
export function calculateDestinationCost(
  basePrice: number,
  destinationTier: DestinationTier
): number {
  const multiplier = DESTINATION_TIERS[destinationTier].multiplier;
  return basePrice * multiplier;
}

/**
 * Calculate destination price WITH RANGE (new realistic version)
 * Returns price range based on tier, avoiding fake precision
 */
export function calculateDestinationPriceRange(
  basePrice: number,
  destinationTier: DestinationTier
): CostRange {
  const multiplier = DESTINATION_TIERS[destinationTier].multiplier;
  const typical = basePrice * multiplier;
  
  // Add 20-30% variance based on local market conditions
  const variance = destinationTier === 'budget' ? 0.3 : 0.2;
  
  return {
    min: Math.round(typical * (1 - variance)),
    max: Math.round(typical * (1 + variance)),
    likely: Math.round(typical),
  };
}

/**
 * Get recommendation (legacy interface)
 */
export function getRecommendation(carryCost: number, destinationCost: number): Recommendation {
  if (carryCost < destinationCost * 0.7) {
    return 'BRING';
  }
  
  if (destinationCost < carryCost * 0.8) {
    return 'BUY';
  }

  return 'SKIP';
}

/**
 * Get recommendation WITH EXPLANATION (new realistic version)
 * Returns recommendation with confidence, reasoning, and trade-offs
 */
export function getRecommendationWithReasoning(
  carryFeeRange: CostRange,
  destinationPriceRange: CostRange,
  risk: RiskAssessment
): {
  recommendation: Recommendation;
  confidence: number;
  explanation: string;
  reasoning: string[];
  worstCase: string;
} {
  const reasoning: string[] = [];
  
  // Calculate savings ranges
  const savingsByBuying = {
    min: carryFeeRange.min - destinationPriceRange.max,
    max: carryFeeRange.max - destinationPriceRange.min,
    likely: carryFeeRange.likely - destinationPriceRange.likely,
  };

  const savingsByBringing = {
    min: destinationPriceRange.min - carryFeeRange.max,
    max: destinationPriceRange.max - carryFeeRange.min,
    likely: destinationPriceRange.likely - carryFeeRange.likely,
  };

  let recommendation: Recommendation;
  let confidence: number;
  let explanation: string;

  // Decision logic based on risk zone and savings
  if (risk.zone === 'GREEN') {
    recommendation = 'BRING';
    confidence = 0.85;
    explanation = `Safe to bring. Within weight limit, minimal fee risk.`;
    reasoning.push('Within airline weight limit');
    reasoning.push(`Avoid local purchase ($${destinationPriceRange.min}-$${destinationPriceRange.max})`);
    
  } else if (risk.zone === 'RED' && savingsByBuying.likely > 15) {
    recommendation = 'BUY';
    confidence = 0.75;
    explanation = `Buying locally likely saves $${savingsByBuying.min}-$${savingsByBuying.max}.`;
    reasoning.push(`High fee risk ($${carryFeeRange.min}-$${carryFeeRange.max})`);
    reasoning.push('Local purchase likely cheaper');
    
  } else if (risk.zone === 'YELLOW' && Math.abs(savingsByBuying.likely) < 20) {
    recommendation = 'SKIP';
    confidence = 0.5;
    explanation = `Marginal cost difference. Consider if you really need this item.`;
    reasoning.push('Similar costs either way');
    reasoning.push('Enforcement unpredictable');
    
  } else if (savingsByBringing.likely > 20) {
    recommendation = 'BRING';
    confidence = 0.65;
    explanation = `Local prices high enough to justify bringing, despite fee risk.`;
    reasoning.push(`High local prices ($${destinationPriceRange.min}-$${destinationPriceRange.max})`);
    reasoning.push('May save money even with potential fees');
    
  } else {
    recommendation = 'SKIP';
    confidence = 0.55;
    explanation = `Costs similar either way. Your choice depends on convenience.`;
    reasoning.push('No clear cost winner');
    reasoning.push('Consider: Do you really need this?');
  }

  // Build worst case scenario
  let worstCase: string;
  if (recommendation === 'BRING') {
    worstCase = `Worst case: $${carryFeeRange.max} in overweight fees at gate.`;
  } else if (recommendation === 'BUY') {
    worstCase = `Worst case: $${destinationPriceRange.max} locally, potentially lower quality.`;
  } else {
    worstCase = `Worst case: Skip it and save $${Math.max(carryFeeRange.max, destinationPriceRange.max)}.`;
  }

  return {
    recommendation,
    confidence,
    explanation,
    reasoning,
    worstCase,
  };
}

/**
 * Calculate savings (legacy interface)
 */
export function calculateSavings(
  recommendation: Recommendation,
  carryCost: number,
  destinationCost: number
): number {
  switch (recommendation) {
    case 'BRING':
      return destinationCost - carryCost;
    case 'BUY':
      return carryCost - destinationCost;
    case 'SKIP':
      return destinationCost;
    default:
      return 0;
  }
}

/**
 * Analyze item (legacy interface, preserved for backward compatibility)
 */
export function analyzeItem(
  item: Item,
  airline: Airline,
  destinationTier: DestinationTier,
  tripId: number,
  totalCurrentWeightLbs: number = 0
): TripItem {
  const carryCost = calculateCarryCost(item.basePriceUsd, item.avgWeightLbs, airline, totalCurrentWeightLbs);
  const destinationCost = calculateDestinationCost(item.basePriceUsd, destinationTier);
  const recommendation = getRecommendation(carryCost, destinationCost);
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
 * Analyze item WITH RANGES (new enhanced version)
 */
export function analyzeItemEnhanced(
  item: Item,
  airlineCode: string,
  destinationTier: DestinationTier,
  fareClass: FareClass,
  tripId: number
): EnhancedTripItem {
  // Convert lbs to kg for new system
  const weightKg = item.avgWeightLbs * 0.453592;
  
  // Get policy and calculate ranges
  const policy = getAirlinePolicy(airlineCode);
  const carryFeeRange = calculateBaggageFeeRange(weightKg, airlineCode, fareClass);
  const destinationPriceRange = calculateDestinationPriceRange(item.basePriceUsd, destinationTier);
  
  // Get risk assessment
  const risk = policy 
    ? classifyWeightRisk(weightKg, policy, fareClass, 'carryon')
    : {
        zone: 'YELLOW' as const,
        confidence: 0.5,
        title: 'Unknown Risk',
        explanation: 'Policy not available',
        recommendation: 'Check airline policy',
        worstCaseFee: { min: 0, max: 100 },
        likelyFee: { min: 0, max: 50 },
        factors: ['Policy unavailable'],
      };

  // Get recommendation with reasoning
  const analysis = getRecommendationWithReasoning(
    carryFeeRange,
    destinationPriceRange,
    risk
  );

  // Legacy compatibility values (use "likely" estimates)
  const carryCost = item.basePriceUsd + carryFeeRange.likely;
  const destinationCost = destinationPriceRange.likely;
  const savings = calculateSavings(analysis.recommendation, carryCost, destinationCost);

  return {
    tripId,
    itemId: item.id,
    recommendation: analysis.recommendation,
    carryCost,
    destinationCost,
    savings,
    
    // Enhanced fields
    carryFeeRange,
    destinationPriceRange,
    risk,
    confidence: analysis.confidence,
    explanation: analysis.explanation,
    reasoning: analysis.reasoning,
    worstCase: analysis.worstCase,
  };
}

/**
 * Calculate trip analysis (legacy interface)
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

    const carryCost = calculateCarryCost(item.basePriceUsd, weight, airline, totalWeight - weight);
    const destinationCost = calculateDestinationCost(item.basePriceUsd, destinationTier);
    
    totalCarryCost += carryCost;
    totalDestinationCost += destinationCost;

    const recommendation = getRecommendation(carryCost, destinationCost);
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
 * Helper functions (preserved from legacy)
 */
export function getWeightPoundFee(airline: Airline): number {
  if (airline.carryOnFee === 0) return 0;
  return airline.carryOnFee / 25;
}

export function getRemainingCapacity(airline: Airline, currentWeightLbs: number): number {
  return Math.max(0, airline.personalItemLbs - currentWeightLbs);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatWeight(lbs: number): string {
  return `${lbs.toFixed(2)} lbs`;
}

/**
 * Format cost range for display (new helper)
 */
export function formatCostRange(range: CostRange, showLikely: boolean = true): string {
  if (range.min === range.max) {
    return formatCurrency(range.min);
  }
  if (showLikely && range.likely !== range.min && range.likely !== range.max) {
    return `${formatCurrency(range.min)}-${formatCurrency(range.max)} (typically ${formatCurrency(range.likely)})`;
  }
  return `${formatCurrency(range.min)}-${formatCurrency(range.max)}`;
}
