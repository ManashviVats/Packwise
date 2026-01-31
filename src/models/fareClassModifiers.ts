// Fare class modifiers for baggage allowances and enforcement
// These adjust base airline policies based on ticket type

export type FareClass = 'basic' | 'economy' | 'premium' | 'business' | 'first';

export interface FareClassModifier {
  name: string;
  weightAllowanceMultiplier: number; // 1.0 = base, 1.5 = 50% more
  feeMultiplier: number; // 1.0 = base, 0.5 = 50% discount
  enforcementAdjustment: number; // -2 to +2, affects strictness
  notes: string;
}

export const FARE_CLASS_MODIFIERS: Record<FareClass, FareClassModifier> = {
  basic: {
    name: 'Basic Economy',
    weightAllowanceMultiplier: 0.9, // Often restricted
    feeMultiplier: 1.2, // Higher fees
    enforcementAdjustment: 2, // Much stricter enforcement
    notes: 'Stricter enforcement, limited flexibility, higher fees for overages.',
  },

  economy: {
    name: 'Economy / Main Cabin',
    weightAllowanceMultiplier: 1.0, // Standard allowance
    feeMultiplier: 1.0, // Standard fees
    enforcementAdjustment: 0, // Normal enforcement
    notes: 'Standard baggage policy applies.',
  },

  premium: {
    name: 'Premium Economy',
    weightAllowanceMultiplier: 1.1, // Slightly more lenient
    feeMultiplier: 0.8, // Reduced fees
    enforcementAdjustment: -1, // Slightly more lenient
    notes: 'Increased allowance, more flexibility, agents more accommodating.',
  },

  business: {
    name: 'Business Class',
    weightAllowanceMultiplier: 1.5, // 50% more allowance
    feeMultiplier: 0.5, // Half fees (if any)
    enforcementAdjustment: -2, // Much more lenient
    notes: 'Generous allowance, rarely enforced strictly, often waived fees.',
  },

  first: {
    name: 'First Class',
    weightAllowanceMultiplier: 2.0, // Double allowance
    feeMultiplier: 0.2, // Minimal fees
    enforcementAdjustment: -3, // Rarely enforced
    notes: 'Maximum allowance, fees almost never charged, enforcement minimal.',
  },
};

// Apply fare class modifier to a weight limit
export function applyFareClassToWeight(baseWeight: number, fareClass: FareClass): number {
  const modifier = FARE_CLASS_MODIFIERS[fareClass];
  return Math.round(baseWeight * modifier.weightAllowanceMultiplier);
}

// Calculate adjusted fee with fare class
export function applyFareClassToFee(baseFee: number, fareClass: FareClass): number {
  const modifier = FARE_CLASS_MODIFIERS[fareClass];
  return Math.round(baseFee * modifier.feeMultiplier);
}

// Adjust enforcement strictness (1-10 scale) based on fare class
export function adjustEnforcement(baseStrictness: number, fareClass: FareClass): number {
  const modifier = FARE_CLASS_MODIFIERS[fareClass];
  const adjusted = baseStrictness + modifier.enforcementAdjustment;
  return Math.max(1, Math.min(10, adjusted)); // Clamp to 1-10
}
