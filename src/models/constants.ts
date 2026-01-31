// Application constants and default values

// Airline baggage fee data (updated Jan 2026)
// Sources:
// - Delta: https://www.delta.com/us/en/baggage/overview ($35 first checked bag)
// - Spirit: https://www.spirit.com/optional-services ($65 carry-on, $50 checked)
// - Frontier: https://www.flyfrontier.com/travel/travel-info/bag-options/
// - Southwest: https://www.southwest.com/baggage/ (2 free checked bags!)
// - United: https://www.united.com/ual/en/us/fly/travel/baggage.html
// Note: Fees vary by booking method/timing. These represent typical online pre-purchase prices.
// PackWise considers BOTH carry-on AND checked bag fees to give accurate recommendations.

export const INITIAL_AIRLINES = [
  {
    code: 'NK' as const,
    name: 'Spirit Airlines',
    personalItemLbs: 18,
    carryOnFee: 65,     // Carry-on bag fee (online rate)
    checkedFee: 50      // First checked bag fee (online rate)
  },
  {
    code: 'F9' as const,
    name: 'Frontier Airlines',
    personalItemLbs: 15,
    carryOnFee: 60,     // Carry-on bag fee (online rate)
    checkedFee: 55      // First checked bag fee (online rate)
  },
  {
    code: 'WN' as const,
    name: 'Southwest Airlines',
    personalItemLbs: 10,
    carryOnFee: 0,      // FREE carry-on (unique to Southwest)
    checkedFee: 0       // FREE first AND second checked bags (unique to Southwest)
  },
  {
    code: 'DL' as const,
    name: 'Delta Basic Economy',
    personalItemLbs: 10,
    carryOnFee: 0,      // FREE carry-on for Basic Economy
    checkedFee: 35      // First checked bag fee (verified Jan 2026)
  },
  {
    code: 'UA' as const,
    name: 'United Basic Economy',
    personalItemLbs: 9,
    carryOnFee: 0,      // FREE carry-on for Basic Economy
    checkedFee: 35      // First checked bag fee
  }
];

export const INITIAL_ITEMS = [
  // Toiletries (20 items)
  { id: 1, name: 'Toothbrush', category: 'toiletries' as const, avgWeightLbs: 0.1, basePriceUsd: 3.99 },
  { id: 2, name: 'Toothpaste', category: 'toiletries' as const, avgWeightLbs: 0.15, basePriceUsd: 4.49 },
  { id: 3, name: 'Shampoo (12 oz)', category: 'toiletries' as const, avgWeightLbs: 0.8, basePriceUsd: 6.99 },
  { id: 4, name: 'Conditioner (12 oz)', category: 'toiletries' as const, avgWeightLbs: 0.8, basePriceUsd: 7.49 },
  { id: 5, name: 'Deodorant', category: 'toiletries' as const, avgWeightLbs: 0.2, basePriceUsd: 5.99 },
  { id: 6, name: 'Sunscreen (6 oz)', category: 'toiletries' as const, avgWeightLbs: 0.7, basePriceUsd: 9.99 },
  { id: 7, name: 'Body Wash', category: 'toiletries' as const, avgWeightLbs: 0.85, basePriceUsd: 6.49 },
  { id: 8, name: 'Face Moisturizer', category: 'toiletries' as const, avgWeightLbs: 0.3, basePriceUsd: 12.99 },
  { id: 9, name: 'Razor', category: 'toiletries' as const, avgWeightLbs: 0.15, basePriceUsd: 8.99 },
  { id: 10, name: 'Shaving Cream', category: 'toiletries' as const, avgWeightLbs: 0.6, basePriceUsd: 5.49 },
  { id: 11, name: 'Makeup Kit', category: 'toiletries' as const, avgWeightLbs: 0.5, basePriceUsd: 35.99 },
  { id: 12, name: 'Hair Brush', category: 'toiletries' as const, avgWeightLbs: 0.25, basePriceUsd: 9.99 },
  { id: 13, name: 'Contact Lens Solution', category: 'toiletries' as const, avgWeightLbs: 0.4, basePriceUsd: 7.99 },
  { id: 14, name: 'Hand Sanitizer', category: 'toiletries' as const, avgWeightLbs: 0.15, basePriceUsd: 3.49 },
  { id: 15, name: 'Lip Balm', category: 'toiletries' as const, avgWeightLbs: 0.05, basePriceUsd: 3.99 },
  { id: 16, name: 'Cologne/Perfume', category: 'toiletries' as const, avgWeightLbs: 0.35, basePriceUsd: 45.99 },
  { id: 17, name: 'Nail Clippers', category: 'toiletries' as const, avgWeightLbs: 0.1, basePriceUsd: 4.99 },
  { id: 18, name: 'Cotton Swabs', category: 'toiletries' as const, avgWeightLbs: 0.2, basePriceUsd: 2.99 },
  { id: 19, name: 'Pain Relievers', category: 'toiletries' as const, avgWeightLbs: 0.15, basePriceUsd: 6.99 },
  { id: 20, name: 'Band-Aids', category: 'toiletries' as const, avgWeightLbs: 0.1, basePriceUsd: 4.49 },

  // Clothing (15 items)
  { id: 21, name: 'T-Shirt', category: 'clothing' as const, avgWeightLbs: 0.35, basePriceUsd: 12.99 },
  { id: 22, name: 'Jeans', category: 'clothing' as const, avgWeightLbs: 1.2, basePriceUsd: 39.99 },
  { id: 23, name: 'Shorts', category: 'clothing' as const, avgWeightLbs: 0.4, basePriceUsd: 24.99 },
  { id: 24, name: 'Running Shoes', category: 'clothing' as const, avgWeightLbs: 1.5, basePriceUsd: 65.0 },
  { id: 25, name: 'Sandals', category: 'clothing' as const, avgWeightLbs: 0.8, basePriceUsd: 29.99 },
  { id: 26, name: 'Jacket', category: 'clothing' as const, avgWeightLbs: 2.1, basePriceUsd: 79.99 },
  { id: 27, name: 'Sweater', category: 'clothing' as const, avgWeightLbs: 0.7, basePriceUsd: 34.99 },
  { id: 28, name: 'Dress Shirt', category: 'clothing' as const, avgWeightLbs: 0.4, basePriceUsd: 29.99 },
  { id: 29, name: 'Underwear (3-pack)', category: 'clothing' as const, avgWeightLbs: 0.2, basePriceUsd: 14.99 },
  { id: 30, name: 'Socks (3-pack)', category: 'clothing' as const, avgWeightLbs: 0.15, basePriceUsd: 9.99 },
  { id: 31, name: 'Swimsuit', category: 'clothing' as const, avgWeightLbs: 0.3, basePriceUsd: 34.99 },
  { id: 32, name: 'Pajamas', category: 'clothing' as const, avgWeightLbs: 0.5, basePriceUsd: 24.99 },
  { id: 33, name: 'Hat/Cap', category: 'clothing' as const, avgWeightLbs: 0.2, basePriceUsd: 18.99 },
  { id: 34, name: 'Winter Coat', category: 'clothing' as const, avgWeightLbs: 3.2, basePriceUsd: 129.99 },
  { id: 35, name: 'Rain Jacket', category: 'clothing' as const, avgWeightLbs: 0.9, basePriceUsd: 49.99 },

  // Electronics (10 items)
  { id: 36, name: 'Phone Charger', category: 'electronics' as const, avgWeightLbs: 0.3, basePriceUsd: 19.99 },
  { id: 37, name: 'Laptop Charger', category: 'electronics' as const, avgWeightLbs: 0.8, basePriceUsd: 59.99 },
  { id: 38, name: 'Headphones', category: 'electronics' as const, avgWeightLbs: 0.5, basePriceUsd: 29.99 },
  { id: 39, name: 'Portable Battery', category: 'electronics' as const, avgWeightLbs: 0.8, basePriceUsd: 34.99 },
  { id: 40, name: 'USB Cable', category: 'electronics' as const, avgWeightLbs: 0.1, basePriceUsd: 9.99 },
  { id: 41, name: 'Travel Adapter', category: 'electronics' as const, avgWeightLbs: 0.3, basePriceUsd: 14.99 },
  { id: 42, name: 'Camera', category: 'electronics' as const, avgWeightLbs: 1.2, basePriceUsd: 299.99 },
  { id: 43, name: 'E-Reader/Kindle', category: 'electronics' as const, avgWeightLbs: 0.4, basePriceUsd: 89.99 },
  { id: 44, name: 'Bluetooth Speaker', category: 'electronics' as const, avgWeightLbs: 0.7, basePriceUsd: 39.99 },
  { id: 45, name: 'Smart Watch', category: 'electronics' as const, avgWeightLbs: 0.15, basePriceUsd: 199.99 },

  // Accessories (10 items)
  { id: 46, name: 'Sunglasses', category: 'accessories' as const, avgWeightLbs: 0.2, basePriceUsd: 24.99 },
  { id: 47, name: 'Water Bottle', category: 'accessories' as const, avgWeightLbs: 0.6, basePriceUsd: 15.99 },
  { id: 48, name: 'Backpack', category: 'accessories' as const, avgWeightLbs: 1.5, basePriceUsd: 49.99 },
  { id: 49, name: 'Travel Pillow', category: 'accessories' as const, avgWeightLbs: 0.5, basePriceUsd: 19.99 },
  { id: 50, name: 'Umbrella', category: 'accessories' as const, avgWeightLbs: 0.7, basePriceUsd: 16.99 },
  { id: 51, name: 'Belt', category: 'accessories' as const, avgWeightLbs: 0.3, basePriceUsd: 19.99 },
  { id: 52, name: 'Wallet', category: 'accessories' as const, avgWeightLbs: 0.2, basePriceUsd: 29.99 },
  { id: 53, name: 'Watch', category: 'accessories' as const, avgWeightLbs: 0.2, basePriceUsd: 89.99 },
  { id: 54, name: 'Scarf', category: 'accessories' as const, avgWeightLbs: 0.3, basePriceUsd: 22.99 },
  { id: 55, name: 'Gloves', category: 'accessories' as const, avgWeightLbs: 0.2, basePriceUsd: 18.99 },

  // Misc (5 items)
  { id: 56, name: 'Book', category: 'misc' as const, avgWeightLbs: 1.0, basePriceUsd: 16.99 },
  { id: 57, name: 'Travel Guide', category: 'misc' as const, avgWeightLbs: 0.8, basePriceUsd: 19.99 },
  { id: 58, name: 'Notebook', category: 'misc' as const, avgWeightLbs: 0.5, basePriceUsd: 7.99 },
  { id: 59, name: 'Pen Set', category: 'misc' as const, avgWeightLbs: 0.1, basePriceUsd: 5.99 },
  { id: 60, name: 'Snacks', category: 'misc' as const, avgWeightLbs: 0.5, basePriceUsd: 8.99 }
];

export const MAX_ITEMS_PER_TRIP = 15;
export const WEIGHT_ESTIMATION_ERROR_MARGIN = 0.15; // ±15% for AI estimates
export const DATABASE_WEIGHT_ACCURACY = 0.05; // ±5% for database values

// Category information helper
export const getCategoryInfo = (category: string) => {
  const categoryMap: Record<string, { emoji: string; label: string }> = {
    toiletries: { emoji: '🧴', label: 'Toiletries' },
    clothing: { emoji: '👕', label: 'Clothing' },
    electronics: { emoji: '📱', label: 'Electronics' },
    accessories: { emoji: '👜', label: 'Accessories' },
    misc: { emoji: '📦', label: 'Misc' }
  };
  return categoryMap[category] || { emoji: '📦', label: 'Item' };
};
