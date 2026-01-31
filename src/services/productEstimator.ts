// Product Estimator - Smart defaults for any product

import { ItemCategory } from '@/models/types';
import { searchProduct, getAPIStatusMessage } from './productSearchAPI';
import { estimateLocalPrice, estimateLocalPriceSync } from './priceEstimator';

interface ProductEstimate {
  category: ItemCategory;
  estimatedWeight: number; // lbs
  estimatedPrice: number; // USD
  confidence: 'high' | 'medium' | 'low';
}

// Category keywords for classification
const CATEGORY_KEYWORDS: Record<ItemCategory, string[]> = {
  toiletries: [
    'shampoo', 'soap', 'toothbrush', 'toothpaste', 'deodorant', 'sunscreen',
    'lotion', 'moisturizer', 'razor', 'shaving', 'cream', 'cologne', 'perfume',
    'makeup', 'lipstick', 'mascara', 'foundation', 'brush', 'comb', 'hairspray',
    'conditioner', 'bodywash', 'facewash', 'cleanser', 'toner', 'serum'
  ],
  clothing: [
    'shirt', 'pants', 'jeans', 'shorts', 'dress', 'skirt', 'jacket', 'coat',
    'sweater', 'hoodie', 'socks', 'underwear', 'bra', 'shoes', 'sneakers',
    'boots', 'sandals', 'hat', 'cap', 'gloves', 'scarf', 't-shirt', 'polo',
    'suit', 'tie', 'blouse', 'leggings', 'pajamas', 'swimsuit', 'bikini'
  ],
  electronics: [
    'charger', 'cable', 'adapter', 'battery', 'phone', 'laptop', 'tablet',
    'camera', 'headphones', 'earbuds', 'speaker', 'watch', 'smartwatch',
    'kindle', 'e-reader', 'power bank', 'mouse', 'keyboard', 'usb',
    'airpods', 'gopro', 'drone', 'console', 'controller'
  ],
  accessories: [
    'sunglasses', 'glasses', 'wallet', 'purse',
    'belt', 'jewelry', 'necklace', 'bracelet', 'ring', 'earrings',
    'umbrella', 'keychain', 'lanyard'
  ],
  sports: [
    'yoga', 'mat', 'dumbbells', 'weights', 'resistance', 'band',
    'running', 'shoes', 'athletic', 'sneakers', 'workout', 'gym',
    'tennis', 'racket', 'basketball', 'football', 'soccer', 'ball',
    'swimming', 'goggles', 'cap', 'towel', 'fitness', 'tracker',
    'bike', 'helmet', 'skateboard', 'rollerblades', 'skates'
  ],
  food: [
    'snacks', 'protein', 'bar', 'energy', 'granola', 'nuts',
    'trail', 'mix', 'jerky', 'candy', 'gum', 'mints',
    'coffee', 'tea', 'instant', 'meal', 'powder', 'vitamins',
    'supplements', 'electrolytes', 'drink'
  ],
  books: [
    'book', 'novel', 'magazine', 'journal', 'diary', 'notebook',
    'planner', 'guide', 'travel', 'map', 'cards', 'deck',
    'puzzle', 'game', 'entertainment', 'reading'
  ],
  medical: [
    'medicine', 'medication', 'pills', 'prescription', 'inhaler',
    'bandaid', 'bandage', 'gauze', 'antibiotic', 'pain', 'relief',
    'ibuprofen', 'tylenol', 'aspirin', 'allergy', 'antihistamine',
    'thermometer', 'first', 'aid', 'kit', 'sanitizer', 'wipes',
    'mask', 'gloves', 'epipen', 'insulin', 'syringe'
  ],
  'travel-gear': [
    'backpack', 'luggage', 'suitcase', 'duffel', 'bag', 'packing', 'cubes',
    'travel', 'pillow', 'neck', 'sleep', 'mask', 'earplugs',
    'water', 'bottle', 'thermos', 'flask', 'lock', 'padlock',
    'adapter', 'converter', 'passport', 'holder', 'wallet',
    'toiletry', 'organizer', 'laundry', 'compression'
  ],
  office: [
    'pen', 'pencil', 'marker', 'highlighter', 'eraser',
    'notebook', 'notepad', 'paper', 'folder', 'binder',
    'stapler', 'clips', 'tape', 'scissors', 'calculator',
    'sticky', 'notes', 'planner', 'agenda'
  ],
  baby: [
    'baby', 'infant', 'diaper', 'wipes', 'formula', 'bottle',
    'pacifier', 'bib', 'onesie', 'stroller', 'carrier',
    'car seat', 'toys', 'rattle', 'blanket', 'sippy',
    'teething', 'baby food', 'changing', 'pad'
  ],
  outdoor: [
    'tent', 'sleeping', 'bag', 'camping', 'backpack', 'hiking',
    'flashlight', 'lantern', 'headlamp', 'compass', 'map',
    'camping', 'stove', 'cooler', 'hammock', 'trekking',
    'poles', 'carabiner', 'rope', 'knife', 'multi-tool',
    'binoculars', 'whistle', 'survival', 'outdoor'
  ],
  documents: [
    'passport', 'visa', 'id', 'license', 'ticket', 'boarding',
    'insurance', 'itinerary', 'reservation', 'permit',
    'certificate', 'card', 'document', 'paper', 'form',
    'birth certificate', 'vaccination'
  ],
  furniture: [
    'chair', 'table', 'desk', 'bed', 'sofa', 'couch',
    'dresser', 'cabinet', 'shelf', 'bookshelf', 'nightstand',
    'lamp', 'mattress', 'futon', 'ottoman', 'bench',
    'stool', 'wardrobe', 'vanity', 'armchair'
  ],
  misc: []
};

// Weight ranges by category (lbs)
const CATEGORY_WEIGHT_RANGES: Record<ItemCategory, { min: number; avg: number; max: number }> = {
  toiletries: { min: 0.1, avg: 0.5, max: 1.5 },
  clothing: { min: 0.2, avg: 1.0, max: 3.0 },
  electronics: { min: 0.1, avg: 0.6, max: 4.0 },
  accessories: { min: 0.1, avg: 0.4, max: 2.0 },
  sports: { min: 0.3, avg: 2.5, max: 8.0 },
  food: { min: 0.1, avg: 0.6, max: 3.0 },
  books: { min: 0.3, avg: 1.0, max: 2.5 },
  medical: { min: 0.05, avg: 0.3, max: 1.0 },
  'travel-gear': { min: 0.5, avg: 2.0, max: 6.0 },
  office: { min: 0.05, avg: 0.2, max: 1.0 },
  baby: { min: 0.1, avg: 1.5, max: 15.0 },
  outdoor: { min: 0.5, avg: 3.0, max: 10.0 },
  documents: { min: 0.01, avg: 0.05, max: 0.2 },
  furniture: { min: 10.0, avg: 50.0, max: 200.0 },
  misc: { min: 0.2, avg: 0.8, max: 2.5 }
};

// Price ranges by category (USD) - Updated with realistic travel product prices
const CATEGORY_PRICE_RANGES: Record<ItemCategory, { min: number; avg: number; max: number }> = {
  toiletries: { min: 3, avg: 12, max: 35 },
  clothing: { min: 15, avg: 45, max: 180 },
  electronics: { min: 15, avg: 50, max: 350 },
  accessories: { min: 8, avg: 30, max: 120 },
  sports: { min: 10, avg: 40, max: 200 },
  food: { min: 2, avg: 8, max: 30 },
  books: { min: 5, avg: 15, max: 40 },
  medical: { min: 3, avg: 15, max: 60 },
  'travel-gear': { min: 15, avg: 35, max: 150 },
  office: { min: 1, avg: 5, max: 25 },
  baby: { min: 5, avg: 25, max: 300 },
  outdoor: { min: 10, avg: 60, max: 400 },
  documents: { min: 0, avg: 10, max: 50 },
  furniture: { min: 100, avg: 500, max: 3000 },
  misc: { min: 10, avg: 25, max: 90 }
};

// Specific product patterns with known estimates - Expanded database
const KNOWN_PRODUCTS: Record<string, Partial<ProductEstimate>> = {
  // Toiletries - Common travel items
  'toothbrush': { category: 'toiletries', estimatedWeight: 0.05, estimatedPrice: 4, confidence: 'high' },
  'toothpaste': { category: 'toiletries', estimatedWeight: 0.3, estimatedPrice: 5, confidence: 'high' },
  'shampoo': { category: 'toiletries', estimatedWeight: 0.5, estimatedPrice: 8, confidence: 'high' },
  'conditioner': { category: 'toiletries', estimatedWeight: 0.5, estimatedPrice: 8, confidence: 'high' },
  'body wash': { category: 'toiletries', estimatedWeight: 0.5, estimatedPrice: 7, confidence: 'high' },
  'deodorant': { category: 'toiletries', estimatedWeight: 0.2, estimatedPrice: 6, confidence: 'high' },
  'sunscreen': { category: 'toiletries', estimatedWeight: 0.4, estimatedPrice: 12, confidence: 'high' },
  'razor': { category: 'toiletries', estimatedWeight: 0.1, estimatedPrice: 10, confidence: 'high' },
  'shaving cream': { category: 'toiletries', estimatedWeight: 0.3, estimatedPrice: 6, confidence: 'high' },
  'hair dryer': { category: 'electronics', estimatedWeight: 1.5, estimatedPrice: 35, confidence: 'high' },
  'electric toothbrush': { category: 'electronics', estimatedWeight: 0.4, estimatedPrice: 45, confidence: 'high' },
  'contact lens': { category: 'toiletries', estimatedWeight: 0.05, estimatedPrice: 30, confidence: 'high' },
  'hair straightener': { category: 'electronics', estimatedWeight: 1.2, estimatedPrice: 40, confidence: 'high' },
  'makeup': { category: 'toiletries', estimatedWeight: 0.3, estimatedPrice: 25, confidence: 'high' },
  'perfume': { category: 'toiletries', estimatedWeight: 0.2, estimatedPrice: 60, confidence: 'high' },
  'cologne': { category: 'toiletries', estimatedWeight: 0.2, estimatedPrice: 55, confidence: 'high' },
  
  // Clothing - Updated prices
  't-shirt': { category: 'clothing', estimatedWeight: 0.35, estimatedPrice: 20, confidence: 'high' },
  'shirt': { category: 'clothing', estimatedWeight: 0.4, estimatedPrice: 35, confidence: 'high' },
  'pants': { category: 'clothing', estimatedWeight: 1.0, estimatedPrice: 50, confidence: 'high' },
  'jeans': { category: 'clothing', estimatedWeight: 1.2, estimatedPrice: 60, confidence: 'high' },
  'shorts': { category: 'clothing', estimatedWeight: 0.5, estimatedPrice: 30, confidence: 'high' },
  'dress': { category: 'clothing', estimatedWeight: 0.6, estimatedPrice: 55, confidence: 'high' },
  'jacket': { category: 'clothing', estimatedWeight: 2.0, estimatedPrice: 90, confidence: 'high' },
  'coat': { category: 'clothing', estimatedWeight: 2.5, estimatedPrice: 110, confidence: 'high' },
  'sweater': { category: 'clothing', estimatedWeight: 0.8, estimatedPrice: 45, confidence: 'high' },
  'hoodie': { category: 'clothing', estimatedWeight: 1.0, estimatedPrice: 50, confidence: 'high' },
  'socks': { category: 'clothing', estimatedWeight: 0.1, estimatedPrice: 8, confidence: 'high' },
  'underwear': { category: 'clothing', estimatedWeight: 0.1, estimatedPrice: 12, confidence: 'high' },
  'shoes': { category: 'clothing', estimatedWeight: 1.5, estimatedPrice: 70, confidence: 'high' },
  'sneakers': { category: 'clothing', estimatedWeight: 1.5, estimatedPrice: 75, confidence: 'high' },
  'boots': { category: 'clothing', estimatedWeight: 2.0, estimatedPrice: 95, confidence: 'high' },
  'sandals': { category: 'clothing', estimatedWeight: 0.8, estimatedPrice: 40, confidence: 'high' },
  'winter jacket': { category: 'clothing', estimatedWeight: 2.5, estimatedPrice: 140, confidence: 'high' },
  'rain jacket': { category: 'clothing', estimatedWeight: 0.8, estimatedPrice: 65, confidence: 'high' },
  'yoga pants': { category: 'clothing', estimatedWeight: 0.4, estimatedPrice: 40, confidence: 'high' },
  'swimsuit': { category: 'clothing', estimatedWeight: 0.2, estimatedPrice: 35, confidence: 'high' },
  
  // Electronics - Common travel tech
  'phone charger': { category: 'electronics', estimatedWeight: 0.2, estimatedPrice: 25, confidence: 'high' },
  'laptop charger': { category: 'electronics', estimatedWeight: 0.5, estimatedPrice: 60, confidence: 'high' },
  'iphone charger': { category: 'electronics', estimatedWeight: 0.15, estimatedPrice: 20, confidence: 'high' },
  'portable charger': { category: 'electronics', estimatedWeight: 0.6, estimatedPrice: 35, confidence: 'high' },
  'power bank': { category: 'electronics', estimatedWeight: 0.6, estimatedPrice: 35, confidence: 'high' },
  'portable battery': { category: 'electronics', estimatedWeight: 0.6, estimatedPrice: 35, confidence: 'high' },
  'travel adapter': { category: 'electronics', estimatedWeight: 0.3, estimatedPrice: 18, confidence: 'high' },
  'headphones': { category: 'electronics', estimatedWeight: 0.5, estimatedPrice: 50, confidence: 'high' },
  'earbuds': { category: 'electronics', estimatedWeight: 0.1, estimatedPrice: 40, confidence: 'high' },
  'airpods': { category: 'electronics', estimatedWeight: 0.1, estimatedPrice: 150, confidence: 'high' },
  
  // Sports & Fitness
  'yoga mat': { category: 'sports', estimatedWeight: 2.5, estimatedPrice: 25, confidence: 'high' },
  'resistance band': { category: 'sports', estimatedWeight: 0.3, estimatedPrice: 15, confidence: 'high' },
  'water bottle': { category: 'travel-gear', estimatedWeight: 0.6, estimatedPrice: 20, confidence: 'high' },
  'gym towel': { category: 'sports', estimatedWeight: 0.5, estimatedPrice: 12, confidence: 'high' },
  'running shoes': { category: 'sports', estimatedWeight: 1.5, estimatedPrice: 85, confidence: 'high' },
  'swimming goggles': { category: 'sports', estimatedWeight: 0.2, estimatedPrice: 15, confidence: 'high' },
  
  // Food & Snacks
  'protein bar': { category: 'food', estimatedWeight: 0.15, estimatedPrice: 3, confidence: 'high' },
  'energy bar': { category: 'food', estimatedWeight: 0.15, estimatedPrice: 2, confidence: 'high' },
  'trail mix': { category: 'food', estimatedWeight: 0.5, estimatedPrice: 6, confidence: 'high' },
  'instant coffee': { category: 'food', estimatedWeight: 0.3, estimatedPrice: 8, confidence: 'high' },
  'vitamins': { category: 'medical', estimatedWeight: 0.2, estimatedPrice: 15, confidence: 'high' },
  'protein powder': { category: 'food', estimatedWeight: 2.0, estimatedPrice: 30, confidence: 'high' },
  
  // Books & Entertainment
  'book': { category: 'books', estimatedWeight: 1.0, estimatedPrice: 15, confidence: 'high' },
  'kindle': { category: 'electronics', estimatedWeight: 0.4, estimatedPrice: 120, confidence: 'high' },
  'magazine': { category: 'books', estimatedWeight: 0.3, estimatedPrice: 6, confidence: 'high' },
  'notebook': { category: 'office', estimatedWeight: 0.5, estimatedPrice: 8, confidence: 'high' },
  'journal': { category: 'books', estimatedWeight: 0.6, estimatedPrice: 12, confidence: 'high' },
  'playing cards': { category: 'books', estimatedWeight: 0.2, estimatedPrice: 5, confidence: 'high' },
  
  // Medical & Health
  'first aid kit': { category: 'medical', estimatedWeight: 0.8, estimatedPrice: 25, confidence: 'high' },
  'bandaids': { category: 'medical', estimatedWeight: 0.1, estimatedPrice: 5, confidence: 'high' },
  'pain relief': { category: 'medical', estimatedWeight: 0.15, estimatedPrice: 8, confidence: 'high' },
  'hand sanitizer': { category: 'medical', estimatedWeight: 0.3, estimatedPrice: 4, confidence: 'high' },
  'face masks': { category: 'medical', estimatedWeight: 0.05, estimatedPrice: 10, confidence: 'high' },
  'thermometer': { category: 'medical', estimatedWeight: 0.2, estimatedPrice: 15, confidence: 'high' },
  'allergy medicine': { category: 'medical', estimatedWeight: 0.1, estimatedPrice: 12, confidence: 'high' },
  
  // Travel Gear
  'backpack': { category: 'travel-gear', estimatedWeight: 2.0, estimatedPrice: 60, confidence: 'high' },
  'packing cubes': { category: 'travel-gear', estimatedWeight: 0.5, estimatedPrice: 25, confidence: 'high' },
  'travel pillow': { category: 'travel-gear', estimatedWeight: 0.4, estimatedPrice: 20, confidence: 'high' },
  'neck pillow': { category: 'travel-gear', estimatedWeight: 0.4, estimatedPrice: 20, confidence: 'high' },
  'sleep mask': { category: 'travel-gear', estimatedWeight: 0.05, estimatedPrice: 8, confidence: 'high' },
  'earplugs': { category: 'travel-gear', estimatedWeight: 0.02, estimatedPrice: 5, confidence: 'high' },
  'luggage lock': { category: 'travel-gear', estimatedWeight: 0.2, estimatedPrice: 12, confidence: 'high' },
  'toiletry bag': { category: 'travel-gear', estimatedWeight: 0.3, estimatedPrice: 18, confidence: 'high' },
  
  // Office Supplies
  'pen': { category: 'office', estimatedWeight: 0.02, estimatedPrice: 2, confidence: 'high' },
  'pencil': { category: 'office', estimatedWeight: 0.02, estimatedPrice: 1, confidence: 'high' },
  'notepad': { category: 'office', estimatedWeight: 0.3, estimatedPrice: 5, confidence: 'high' },
  'planner': { category: 'office', estimatedWeight: 0.7, estimatedPrice: 15, confidence: 'high' },
  'sticky notes': { category: 'office', estimatedWeight: 0.1, estimatedPrice: 4, confidence: 'high' },
  'highlighter': { category: 'office', estimatedWeight: 0.03, estimatedPrice: 3, confidence: 'high' },
  
  // Accessories
  'sunglasses': { category: 'accessories', estimatedWeight: 0.2, estimatedPrice: 40, confidence: 'high' },
  'watch': { category: 'accessories', estimatedWeight: 0.3, estimatedPrice: 100, confidence: 'high' },
  'wallet': { category: 'accessories', estimatedWeight: 0.2, estimatedPrice: 30, confidence: 'high' },
  'belt': { category: 'accessories', estimatedWeight: 0.3, estimatedPrice: 25, confidence: 'high' },
  'umbrella': { category: 'accessories', estimatedWeight: 0.8, estimatedPrice: 20, confidence: 'high' },
  
  // Baby/Kids
  'diapers': { category: 'baby', estimatedWeight: 2.0, estimatedPrice: 15, confidence: 'high' },
  'baby wipes': { category: 'baby', estimatedWeight: 1.0, estimatedPrice: 8, confidence: 'high' },
  'baby formula': { category: 'baby', estimatedWeight: 2.5, estimatedPrice: 25, confidence: 'high' },
  'baby bottle': { category: 'baby', estimatedWeight: 0.3, estimatedPrice: 10, confidence: 'high' },
  'pacifier': { category: 'baby', estimatedWeight: 0.05, estimatedPrice: 5, confidence: 'high' },
  'baby food': { category: 'baby', estimatedWeight: 1.5, estimatedPrice: 12, confidence: 'high' },
  'stroller': { category: 'baby', estimatedWeight: 15.0, estimatedPrice: 150, confidence: 'high' },
  'car seat': { category: 'baby', estimatedWeight: 12.0, estimatedPrice: 120, confidence: 'high' },
  
  // Outdoor/Camping
  'tent': { category: 'outdoor', estimatedWeight: 5.0, estimatedPrice: 120, confidence: 'high' },
  'sleeping bag': { category: 'outdoor', estimatedWeight: 3.0, estimatedPrice: 70, confidence: 'high' },
  'camping stove': { category: 'outdoor', estimatedWeight: 2.0, estimatedPrice: 40, confidence: 'high' },
  'flashlight': { category: 'outdoor', estimatedWeight: 0.5, estimatedPrice: 20, confidence: 'high' },
  'headlamp': { category: 'outdoor', estimatedWeight: 0.3, estimatedPrice: 25, confidence: 'high' },
  'hiking poles': { category: 'outdoor', estimatedWeight: 1.5, estimatedPrice: 50, confidence: 'high' },
  'camping backpack': { category: 'outdoor', estimatedWeight: 4.0, estimatedPrice: 120, confidence: 'high' },
  
  // Documents
  'passport': { category: 'documents', estimatedWeight: 0.05, estimatedPrice: 0, confidence: 'high' },
  'visa': { category: 'documents', estimatedWeight: 0.01, estimatedPrice: 0, confidence: 'high' },
  'id card': { category: 'documents', estimatedWeight: 0.01, estimatedPrice: 0, confidence: 'high' },
  'boarding pass': { category: 'documents', estimatedWeight: 0.01, estimatedPrice: 0, confidence: 'high' },
  'insurance card': { category: 'documents', estimatedWeight: 0.01, estimatedPrice: 0, confidence: 'high' },
  
  // Furniture
  'table': { category: 'furniture', estimatedWeight: 30.0, estimatedPrice: 200, confidence: 'high' },
  'chair': { category: 'furniture', estimatedWeight: 25.0, estimatedPrice: 150, confidence: 'high' },
  'desk': { category: 'furniture', estimatedWeight: 30.0, estimatedPrice: 300, confidence: 'high' },
  'sofa': { category: 'furniture', estimatedWeight: 100.0, estimatedPrice: 800, confidence: 'high' },
  'bed': { category: 'furniture', estimatedWeight: 80.0, estimatedPrice: 500, confidence: 'high' },
  'mattress': { category: 'furniture', estimatedWeight: 60.0, estimatedPrice: 400, confidence: 'high' },
  'bookshelf': { category: 'furniture', estimatedWeight: 40.0, estimatedPrice: 250, confidence: 'high' },
  'dresser': { category: 'furniture', estimatedWeight: 70.0, estimatedPrice: 350, confidence: 'high' }
};

/**
 * Search for product with enhanced pricing estimation
 * Uses AI to get both weight and price accurately
 */
export async function searchProductDetails(productName: string): Promise<ProductEstimate> {
  try {
    // Try AI-powered complete estimation first
    const { estimateProductComplete } = await import('./priceEstimator');
    const aiEstimate = await estimateProductComplete(productName, 'standard');
    
    if (aiEstimate) {
      const category = detectCategory(productName);
      return {
        category,
        estimatedWeight: aiEstimate.weight,
        estimatedPrice: aiEstimate.price.typical,
        confidence: 'high'
      };
    }
  } catch (aiError) {
    console.debug('AI estimation not available, trying product search API');
  }

  try {
    // Fallback to product search API
    const result = await searchProduct(productName);
    const category = detectCategory(productName);
    
    return {
      category,
      estimatedWeight: result.weight || 0.5,
      estimatedPrice: result.price || 20,
      confidence: result.confidence
    };
  } catch (error) {
    // Final fallback to basic estimation
    return estimateProduct(productName);
  }
}

/**
 * Get API status message for display
 */
export function getSearchStatus(): string {
  return getAPIStatusMessage();
}

/**
 * Detect category from product name using keyword matching
 */
export function detectCategory(productName: string): ItemCategory {
  const lowerName = productName.toLowerCase();
  
  // Check for exact/partial matches in known products first (highest priority)
  for (const [knownProduct, data] of Object.entries(KNOWN_PRODUCTS)) {
    if (lowerName.includes(knownProduct) || knownProduct.includes(lowerName)) {
      if (data.category) return data.category;
    }
  }
  
  // Check category keywords with improved scoring
  let bestMatch: { category: ItemCategory; score: number } = { category: 'misc', score: 0 };
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS) as [ItemCategory, string[]][]) {
    let score = 0;
    for (const keyword of keywords) {
      if (lowerName.includes(keyword)) {
        // Exact word match gets higher score
        const wordBoundary = new RegExp(`\\b${keyword}\\b`);
        if (wordBoundary.test(lowerName)) {
          score += keyword.length * 2;
        } else {
          score += keyword.length;
        }
      }
    }
    if (score > bestMatch.score) {
      bestMatch = { category, score };
    }
  }
  
  // If no match found, try to infer from common patterns
  if (bestMatch.score === 0) {
    if (lowerName.match(/\b(shirt|pant|jean|shoe|sock|dress|jacket|coat)s?\b/)) {
      return 'clothing';
    }
    if (lowerName.match(/\b(charge|cable|adapter|battery|electronic|device)\b/)) {
      return 'electronics';
    }
    if (lowerName.match(/\b(cream|gel|spray|oil|wash|soap|lotion)\b/)) {
      return 'toiletries';
    }
  }
  
  return bestMatch.category;
}

/**
 * Estimate product details from name (synchronous)
 */
export function estimateProduct(productName: string): ProductEstimate {
  const lowerName = productName.toLowerCase().trim();
  console.log(`🔍 [ESTIMATE PRODUCT] Looking up: "${lowerName}"`);
  
  // Check for known products first - use exact match or word match
  for (const [knownProduct, data] of Object.entries(KNOWN_PRODUCTS)) {
    const knownLower = knownProduct.toLowerCase();
    // Exact match or the search term is the known product
    if (lowerName === knownLower || lowerName.split(' ').includes(knownLower) || knownLower.split(' ').includes(lowerName)) {
      console.log(`✅ [ESTIMATE PRODUCT] Found in KNOWN_PRODUCTS: "${knownProduct}"`, data);
      return {
        category: data.category ?? 'misc',
        estimatedWeight: data.estimatedWeight ?? 0.5,
        estimatedPrice: data.estimatedPrice ?? 20,
        confidence: data.confidence ?? 'high'
      };
    }
  }
  
  console.log(`ℹ️ [ESTIMATE PRODUCT] Not found in KNOWN_PRODUCTS, using category detection`);
  
  // Detect category
  const category = detectCategory(productName);
  const weightRange = CATEGORY_WEIGHT_RANGES[category];
  const priceRange = CATEGORY_PRICE_RANGES[category];
  
  // Adjust based on size indicators in name
  let weightMultiplier = 1.0;
  let priceMultiplier = 1.0;
  
  if (lowerName.match(/\b(large|big|xl|xxl|heavy)\b/)) {
    weightMultiplier = 1.5;
    priceMultiplier = 1.3;
  } else if (lowerName.match(/\b(small|mini|compact|travel|portable)\b/)) {
    weightMultiplier = 0.6;
    priceMultiplier = 0.8;
  }
  
  // Check for premium indicators
  if (lowerName.match(/\b(premium|luxury|designer|professional)\b/)) {
    priceMultiplier *= 2.0;
  }
  
  return {
    category,
    estimatedWeight: parseFloat((weightRange.avg * weightMultiplier).toFixed(2)),
    estimatedPrice: parseFloat((priceRange.avg * priceMultiplier).toFixed(2)),
    confidence: 'medium'
  };
}

/**
 * Estimate product details with enhanced pricing (async with AI for both weight and price)
 */
export async function estimateProductEnhanced(
  productName: string,
  destinationTier: 'budget' | 'standard' | 'premium' = 'standard',
  destination?: string
): Promise<ProductEstimate> {
  // Get base estimate immediately  
  const baseEstimate = estimateProduct(productName);
  console.log(`📦 [ESTIMATE] Base estimate for "${productName}":`, baseEstimate);
  
  try {
    // Import the AI estimator - use complete estimation for both weight AND price
    const { estimateProductComplete } = await import('./priceEstimator');
    
    // Try to get complete AI estimation with both weight and price
    const aiEstimate = await estimateProductComplete(productName, destinationTier, destination);
    
    // Use AI estimate if available
    if (aiEstimate) {
      console.log(`🤖 [ESTIMATE] AI complete estimate for "${productName}":`, aiEstimate);
      return {
        category: baseEstimate.category,
        estimatedWeight: aiEstimate.weight,
        estimatedPrice: aiEstimate.price.typical,
        confidence: 'high'
      };
    }
  } catch (error) {
    // Silently fall back to base estimate
    console.debug('Enhanced pricing unavailable, using standard estimate');
  }
  
  console.log(`✅ [ESTIMATE] Final estimate for "${productName}":`, baseEstimate);
  return baseEstimate;
}

/**
 * Validate and normalize product name
 */
export function normalizeProductName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Get category display info
 */
export function getCategoryInfo(category: ItemCategory): { emoji: string; label: string } {
  const info: Record<ItemCategory, { emoji: string; label: string }> = {
    toiletries: { emoji: '🧴', label: 'Toiletries' },
    clothing: { emoji: '👕', label: 'Clothing' },
    electronics: { emoji: '🔌', label: 'Electronics' },
    accessories: { emoji: '🕶️', label: 'Accessories' },
    sports: { emoji: '⚽', label: 'Sports & Fitness' },
    food: { emoji: '🍫', label: 'Food & Snacks' },
    books: { emoji: '📚', label: 'Books & Entertainment' },
    medical: { emoji: '💊', label: 'Medical & Health' },
    'travel-gear': { emoji: '🎒', label: 'Travel Gear' },
    office: { emoji: '✏️', label: 'Office Supplies' },
    baby: { emoji: '👶', label: 'Baby & Kids' },
    outdoor: { emoji: '🏕️', label: 'Outdoor & Camping' },
    documents: { emoji: '📄', label: 'Documents & IDs' },
    furniture: { emoji: '🪑', label: 'Furniture' },
    misc: { emoji: '📦', label: 'Other' }
  };
  return info[category];
}
