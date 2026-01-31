// Risk classification for baggage weight scenarios
// Replaces binary pass/fail with risk zones and explanations

import { BaggagePolicy } from './airlinePolicies';
import { FareClass, adjustEnforcement, applyFareClassToWeight } from './fareClassModifiers';

export type RiskZone = 'GREEN' | 'YELLOW' | 'RED';

export interface RiskAssessment {
  zone: RiskZone;
  confidence: number; // 0-1, how certain we are
  title: string;
  explanation: string;
  recommendation: string;
  worstCaseFee: { min: number; max: number };
  likelyFee: { min: number; max: number };
  factors: string[]; // What influenced this assessment
}

/**
 * Classify weight risk for a given scenario
 * @param itemWeight - Weight of item in kg
 * @param policy - Airline baggage policy
 * @param fareClass - Passenger's fare class
 * @param bagType - 'carryon' or 'checked'
 * @returns Risk assessment with zone, explanation, and fee estimates
 */
export function classifyWeightRisk(
  itemWeight: number,
  policy: BaggagePolicy,
  fareClass: FareClass,
  bagType: 'carryon' | 'checked'
): RiskAssessment {
  const factors: string[] = [];

  // Get base weight limit
  const baseLimit = bagType === 'carryon' 
    ? (policy.carryOn.weightLimit || 999) // If null, assume no limit
    : policy.checked.weightLimit;

  // Apply fare class modifier
  const adjustedLimit = applyFareClassToWeight(baseLimit, fareClass);
  factors.push(`${fareClass} class: ${adjustedLimit}kg limit`);

  // Calculate overage
  const overage = itemWeight - adjustedLimit;
  const overagePercent = (overage / adjustedLimit) * 100;

  // Get enforcement strictness (1-10 scale)
  const enforcement = bagType === 'carryon'
    ? policy.reputation.strictness
    : policy.reputation.strictness;
  const adjustedEnforcement = adjustEnforcement(enforcement, fareClass);
  factors.push(`Enforcement strictness: ${adjustedEnforcement}/10`);

  // Estimate fees
  const { min: minPerKg, max: maxPerKg } = policy.overweightFees.perKg;
  const { min: minFlat, max: maxFlat } = policy.overweightFees.flatFee;

  // Calculate likely fee range
  let likelyFeeMin = 0;
  let likelyFeeMax = 0;
  let worstCaseFeeMin = 0;
  let worstCaseFeeMax = 0;

  if (overage > 0) {
    // Per-kg calculation
    const perKgFeeMin = Math.ceil(overage) * minPerKg;
    const perKgFeeMax = Math.ceil(overage) * maxPerKg;

    // Most airlines use flat fees OR per-kg, whichever is higher
    worstCaseFeeMin = Math.max(perKgFeeMin, minFlat);
    worstCaseFeeMax = Math.max(perKgFeeMax, maxFlat);

    // Likely fees account for fare class and leniency
    if (fareClass === 'basic') {
      likelyFeeMin = worstCaseFeeMin;
      likelyFeeMax = worstCaseFeeMax;
    } else if (fareClass === 'business' || fareClass === 'first') {
      likelyFeeMin = 0;
      likelyFeeMax = Math.round(worstCaseFeeMax * 0.3);
    } else {
      likelyFeeMin = Math.round(worstCaseFeeMin * 0.5);
      likelyFeeMax = Math.round(worstCaseFeeMax * 0.8);
    }
  }

  // Determine risk zone
  let zone: RiskZone;
  let confidence: number;
  let title: string;
  let explanation: string;
  let recommendation: string;

  if (overage <= 0) {
    // Within limit
    zone = 'GREEN';
    confidence = 0.9;
    title = 'Safe - Within Limit';
    explanation = `Your item (${itemWeight}kg) is within the ${adjustedLimit}kg limit. You should not face fees.`;
    recommendation = 'You can bring this item without significant risk.';
    factors.push('Within weight limit');

  } else if (overagePercent <= 10 && adjustedEnforcement <= 5) {
    // Small overage, lenient airline
    zone = 'YELLOW';
    confidence = 0.6;
    title = 'Low Risk - May Pass';
    explanation = `Your item is ${overage.toFixed(1)}kg over the limit (${overagePercent.toFixed(0)}% overage). ${policy.airline} has moderate enforcement.`;
    recommendation = 'Enforcement varies by agent and airport. There is a chance of fees, but many passengers pass.';
    factors.push('Small overage', 'Moderate enforcement');

  } else if (overagePercent <= 20 && adjustedEnforcement <= 7) {
    // Moderate overage
    zone = 'YELLOW';
    confidence = 0.7;
    title = 'Moderate Risk - Enforcement Likely';
    explanation = `Your item is ${overage.toFixed(1)}kg over (${overagePercent.toFixed(0)}% overage). ${policy.airline} enforcement varies but fees are possible.`;
    recommendation = 'You may be charged. Consider redistributing weight or prepaying online for lower fees.';
    factors.push('Moderate overage', 'Variable enforcement');

  } else {
    // Large overage or strict airline
    zone = 'RED';
    confidence = 0.85;
    title = 'High Risk - Fees Likely';
    explanation = `Your item is ${overage.toFixed(1)}kg over the limit (${overagePercent.toFixed(0)}% overage). ${policy.airline} strictly enforces weight limits.`;
    recommendation = 'Fees are very likely. Redistribute weight, ship items, or budget for overweight charges.';
    factors.push('Significant overage', 'Strict enforcement');
  }

  // Add airline-specific notes
  if (policy.reputation.consistency < 6) {
    factors.push('Inconsistent enforcement (varies by airport)');
    confidence *= 0.9; // Reduce confidence for inconsistent airlines
  }

  return {
    zone,
    confidence,
    title,
    explanation,
    recommendation,
    worstCaseFee: { min: Math.round(worstCaseFeeMin), max: Math.round(worstCaseFeeMax) },
    likelyFee: { min: Math.round(likelyFeeMin), max: Math.round(likelyFeeMax) },
    factors,
  };
}

// Get color for risk zone (for UI)
export function getRiskColor(zone: RiskZone): string {
  switch (zone) {
    case 'GREEN': return '#4caf50';
    case 'YELLOW': return '#ff9800';
    case 'RED': return '#f44336';
  }
}

// Get icon for risk zone (Material Icons)
export function getRiskIcon(zone: RiskZone): string {
  switch (zone) {
    case 'GREEN': return 'CheckCircle';
    case 'YELLOW': return 'Warning';
    case 'RED': return 'Error';
  }
}
