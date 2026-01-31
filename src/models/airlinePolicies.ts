// Static airline baggage policy database
// Last updated: January 2026
// Note: Policies change frequently. Always verify with airline before travel.

export interface BaggagePolicy {
  airline: string;
  airlineCode: string;
  carryOn: {
    weightLimit: number | null; // kg, null if not enforced
    sizeLimit: string; // dimensions in cm
    enforcement: 'strict' | 'moderate' | 'rare';
    notes: string;
  };
  checked: {
    weightLimit: number; // kg
    sizeLimit: string;
    enforcement: 'strict' | 'moderate' | 'inconsistent';
    notes: string;
  };
  overweightFees: {
    perKg: { min: number; max: number }; // USD
    flatFee: { min: number; max: number }; // USD
    notes: string;
  };
  reputation: {
    strictness: number; // 1-10 scale
    consistency: number; // 1-10 scale
    notes: string;
  };
}

export const AIRLINE_POLICIES: Record<string, BaggagePolicy> = {
  SPIRIT: {
    airline: 'Spirit Airlines',
    airlineCode: 'SPIRIT',
    carryOn: {
      weightLimit: null,
      sizeLimit: '56 x 46 x 25 cm',
      enforcement: 'strict',
      notes: 'Personal item only included. Carry-on costs extra and strictly enforced at gate.',
    },
    checked: {
      weightLimit: 18, // 40 lbs
      sizeLimit: '158 cm linear',
      enforcement: 'strict',
      notes: 'Weighs all bags. Strictly enforces limits.',
    },
    overweightFees: {
      perKg: { min: 2.5, max: 4.5 },
      flatFee: { min: 50, max: 100 },
      notes: 'Fees vary by route. International routes have higher fees.',
    },
    reputation: {
      strictness: 9,
      consistency: 8,
      notes: 'Known for strict enforcement. Budget carrier with revenue from fees.',
    },
  },

  FRONTIER: {
    airline: 'Frontier Airlines',
    airlineCode: 'FRONTIER',
    carryOn: {
      weightLimit: null,
      sizeLimit: '61 x 41 x 28 cm',
      enforcement: 'strict',
      notes: 'Personal item only included. Carry-on costs extra. Size strictly checked.',
    },
    checked: {
      weightLimit: 23, // 50 lbs
      sizeLimit: '158 cm linear',
      enforcement: 'strict',
      notes: 'Digital scales at check-in. Consistent enforcement.',
    },
    overweightFees: {
      perKg: { min: 2, max: 4 },
      flatFee: { min: 50, max: 75 },
      notes: 'Flat fees common. Pay at check-in or online (cheaper).',
    },
    reputation: {
      strictness: 8,
      consistency: 9,
      notes: 'Very consistent enforcement. Budget carrier model.',
    },
  },

  SOUTHWEST: {
    airline: 'Southwest Airlines',
    airlineCode: 'SOUTHWEST',
    carryOn: {
      weightLimit: null,
      sizeLimit: '61 x 41 x 28 cm',
      enforcement: 'moderate',
      notes: 'Generous policy. Rarely enforces weight. Size checked if obviously oversized.',
    },
    checked: {
      weightLimit: 23, // 50 lbs
      sizeLimit: '158 cm linear',
      enforcement: 'moderate',
      notes: 'First two bags free. Enforcement varies by airport congestion.',
    },
    overweightFees: {
      perKg: { min: 2, max: 3 },
      flatFee: { min: 75, max: 75 },
      notes: 'Flat $75 for 50-100 lbs. Consistent pricing.',
    },
    reputation: {
      strictness: 4,
      consistency: 6,
      notes: 'Customer-friendly. Enforcement depends on flight load and staff.',
    },
  },

  UNITED: {
    airline: 'United Airlines',
    airlineCode: 'UNITED',
    carryOn: {
      weightLimit: null,
      sizeLimit: '56 x 35 x 23 cm',
      enforcement: 'moderate',
      notes: 'Enforcement varies. Stricter on full flights. Basic Economy often forced to gate-check.',
    },
    checked: {
      weightLimit: 23, // 50 lbs for Economy
      sizeLimit: '158 cm linear',
      enforcement: 'inconsistent',
      notes: 'Enforcement varies widely by airport. International hubs stricter.',
    },
    overweightFees: {
      perKg: { min: 3, max: 5 },
      flatFee: { min: 100, max: 200 },
      notes: 'Higher fees on international routes. Up to $200 for 51-70 lbs.',
    },
    reputation: {
      strictness: 6,
      consistency: 5,
      notes: 'Inconsistent enforcement. Hub airports (EWR, ORD, SFO) stricter.',
    },
  },

  AMERICAN: {
    airline: 'American Airlines',
    airlineCode: 'AMERICAN',
    carryOn: {
      weightLimit: null,
      sizeLimit: '56 x 36 x 23 cm',
      enforcement: 'moderate',
      notes: 'Rarely weighs carry-ons. Size enforced on full flights.',
    },
    checked: {
      weightLimit: 23, // 50 lbs for Economy
      sizeLimit: '158 cm linear',
      enforcement: 'inconsistent',
      notes: 'Enforcement varies. Smaller airports more lenient.',
    },
    overweightFees: {
      perKg: { min: 3, max: 5 },
      flatFee: { min: 100, max: 200 },
      notes: '$100 for 51-70 lbs domestic. $200 for international. Per-kg on some routes.',
    },
    reputation: {
      strictness: 6,
      consistency: 4,
      notes: 'Very inconsistent. Depends on agent, airport, and flight load.',
    },
  },

  DELTA: {
    airline: 'Delta Air Lines',
    airlineCode: 'DELTA',
    carryOn: {
      weightLimit: null,
      sizeLimit: '56 x 35 x 23 cm',
      enforcement: 'moderate',
      notes: 'Enforcement depends on flight load. Basic Economy more strict.',
    },
    checked: {
      weightLimit: 23, // 50 lbs for Main Cabin
      sizeLimit: '158 cm linear',
      enforcement: 'moderate',
      notes: 'Generally consistent. International flights stricter.',
    },
    overweightFees: {
      perKg: { min: 3, max: 5 },
      flatFee: { min: 100, max: 200 },
      notes: '$100 domestic for 51-70 lbs. $200 international. Varies by route.',
    },
    reputation: {
      strictness: 6,
      consistency: 7,
      notes: 'More consistent than United/American. Premium hubs enforce strictly.',
    },
  },
};

// Helper to get policy by airline code
export function getAirlinePolicy(airlineCode: string): BaggagePolicy | null {
  return AIRLINE_POLICIES[airlineCode] || null;
}

// Helper to get all supported airlines
export function getSupportedAirlines(): string[] {
  return Object.keys(AIRLINE_POLICIES);
}
