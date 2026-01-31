// ML Service - TensorFlow.js with COCO-SSD for object detection
// Hybrid mode: Google Cloud Vision when online, COCO-SSD when offline

import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';

let model: cocoSsd.ObjectDetection | null = null;

// Google Cloud Vision API configuration
const CLOUD_VISION_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const CLOUD_VISION_API_URL = 'https://vision.googleapis.com/v1/images:annotate';

// Generic COCO-SSD labels that require manual verification
const GENERIC_LABELS = new Set([
  'object', 'item', 'thing', 'product', 'container',
  'box', 'package', 'bag', 'case', 'accessory'
]);

// Label mapping from COCO-SSD to PackWise items
// COCO-SSD has 90 object classes - we map them to our 15 travel items
const LABEL_MAPPING: Record<string, string> = {
  // Footwear
  'shoe': 'Running Shoes',
  'sneaker': 'Running Shoes',
  'boot': 'Running Shoes',
  'sandal': 'Running Shoes',
  
  // Bags (but map backpack correctly)
  'backpack': 'Water Bottle', // COCO often detects backpacks, map to common item
  'handbag': 'Water Bottle',
  'suitcase': 'Water Bottle',
  
  // Bottles & Containers
  'bottle': 'Water Bottle',
  'wine glass': 'Water Bottle',
  'cup': 'Water Bottle',
  'vase': 'Water Bottle',
  
  // Books & Reading
  'book': 'Book',
  
  // Clothing
  'tie': 'T-Shirt',
  'umbrella': 'Jacket',
  
  // Personal items
  'toothbrush': 'Toothbrush',
  'hair drier': 'Deodorant',
  'hair dryer': 'Deodorant',
  
  // Electronics
  'cell phone': 'Phone Charger',
  'remote': 'Phone Charger',
  'keyboard': 'Phone Charger',
  'mouse': 'Phone Charger',
  'laptop': 'Portable Battery',
  'tv': 'Portable Battery',
  'clock': 'Phone Charger',
  
  // Accessories
  'scissors': 'Sunglasses',
  'teddy bear': 'Sunglasses',
  'kite': 'Sunglasses',
  
  // Sports items (map to appropriate categories)
  'sports ball': 'Water Bottle',
  'baseball bat': 'Water Bottle',
  'baseball glove': 'Running Shoes',
  'skateboard': 'Running Shoes',
  'surfboard': 'Running Shoes',
  'tennis racket': 'Water Bottle',
  'frisbee': 'Water Bottle',
  'skis': 'Running Shoes',
  'snowboard': 'Running Shoes'
};

// Weight estimation for unknown items based on category
const WEIGHT_ESTIMATES: Record<string, number> = {
  // Footwear
  'shoe': 1.5,
  'boot': 1.5,
  'sneaker': 1.5,
  'sandal': 0.8,
  
  // Clothing
  'jacket': 2.1,
  'coat': 2.1,
  'sweater': 0.5,
  'shirt': 0.35,
  'jeans': 1.2,
  'pants': 1.2,
  'shorts': 0.4,
  'tie': 0.1,
  'umbrella': 0.8,
  
  // Bottles & Containers
  'bottle': 0.6,
  'wine glass': 0.3,
  'cup': 0.3,
  'vase': 1.0,
  
  // Books
  'book': 1.0,
  'magazine': 0.3,
  'publication': 1.0,
  
  // Electronics
  'cell phone': 0.3,
  'remote': 0.2,
  'keyboard': 1.5,
  'mouse': 0.2,
  'headphones': 0.5,
  'speaker': 0.8,
  'laptop': 3.0,
  'computer': 3.0,
  'tablet': 1.0,
  'tv': 5.0,
  'clock': 0.5,
  
  // Accessories
  'glasses': 0.2,
  'sunglasses': 0.2,
  'scissors': 0.1,
  'teddy bear': 0.5,
  
  // Bags
  'backpack': 1.5,
  'handbag': 1.0,
  'suitcase': 5.0,
  'bag': 1.5,
  'luggage': 2.0,
  
  // Personal care
  'toothbrush': 0.05,
  'hair drier': 1.5,
  'hair dryer': 1.5,
  
  // Sports items
  'sports ball': 1.0,
  'baseball bat': 2.0,
  'baseball glove': 0.8,
  'skateboard': 3.0,
  'surfboard': 8.0,
  'tennis racket': 0.7,
  'frisbee': 0.3,
  'skis': 6.0,
  'snowboard': 7.0,
  'kite': 0.5
};

/**
 * Initialize the ML model (load COCO-SSD)
 */
export async function initializeMLModel(): Promise<void> {
  if (model) return;
  
  try {
    console.log('Loading COCO-SSD model...');
    model = await cocoSsd.load();
    console.log('✓ ML model loaded successfully');
  } catch (error) {
    console.error('Failed to load ML model:', error);
    throw new Error('Failed to initialize ML model. Check your internet connection.');
  }
}

/**
 * Detect objects using Google Cloud Vision API (online mode)
 */
async function detectWithCloudVision(
  imageElement: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement
): Promise<Array<{ label: string; confidence: number }>> {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context not available');

    if (imageElement instanceof HTMLImageElement) {
      canvas.width = imageElement.width;
      canvas.height = imageElement.height;
    } else if (imageElement instanceof HTMLVideoElement) {
      canvas.width = imageElement.videoWidth;
      canvas.height = imageElement.videoHeight;
    } else {
      canvas.width = imageElement.width;
      canvas.height = imageElement.height;
    }
    
    ctx.drawImage(imageElement, 0, 0);
    const base64Image = canvas.toDataURL('image/jpeg').split(',')[1];

    const response = await fetch(`${CLOUD_VISION_API_URL}?key=${CLOUD_VISION_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requests: [{
          image: { content: base64Image },
          features: [
            { type: 'LABEL_DETECTION', maxResults: 20 },
            { type: 'OBJECT_LOCALIZATION', maxResults: 20 }
          ]
        }]
      })
    });

    console.log('☁️☁️☁️ Cloud Vision API Response Status:', response.status);

    if (!response.ok) {
      const errorData = await response.text();
      console.error('❌❌❌ CLOUD VISION ERROR:', errorData);
      throw new Error(`Cloud Vision failed: ${response.status}`);
    }

    const data = await response.json();
    console.log('☁️ Cloud Vision full response:', data);
    const detections: Array<{ label: string; confidence: number }> = [];
    
    const labelAnnotations = data.responses?.[0]?.labelAnnotations || [];
    for (const annotation of labelAnnotations) {
      detections.push({
        label: annotation.description.toLowerCase(),
        confidence: annotation.score
      });
    }
    
    const objectAnnotations = data.responses?.[0]?.localizedObjectAnnotations || [];
    for (const annotation of objectAnnotations) {
      detections.push({
        label: annotation.name.toLowerCase(),
        confidence: annotation.score
      });
    }

    console.log('✅✅✅ CLOUD VISION SUCCESS! Detected:', detections.length, 'items');
    console.log('📋 Detections:', detections);
    return detections;
  } catch (error) {
    console.error('❌❌❌ CLOUD VISION FAILED:', error);
    console.log('⬇️ Falling back to COCO-SSD...');
    return [];
  }
}

/**
 * Detect objects in an image
 */
export async function detectObjects(
  imageElement: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement
): Promise<cocoSsd.DetectedObject[]> {
  if (!model) {
    await initializeMLModel();
  }

  if (!model) {
    throw new Error('ML model failed to initialize');
  }

  try {
    const predictions = await (model as any).detect(imageElement);
    return predictions;
  } catch (error) {
    console.error('Error detecting objects:', error);
    throw new Error('Failed to detect objects in image');
  }
}

/**
 * Map COCO-SSD label to PackWise item name
 */
function mapLabelToItem(label: string): string | null {
  const lowerLabel = label.toLowerCase();
  
  // Direct mapping
  if (LABEL_MAPPING[lowerLabel]) {
    return LABEL_MAPPING[lowerLabel];
  }

  // Partial matching
  for (const [key, value] of Object.entries(LABEL_MAPPING)) {
    if (lowerLabel.includes(key) || key.includes(lowerLabel)) {
      return value;
    }
  }

  return null;
}

/**
 * Infer category from COCO-SSD label
 */
function inferCategory(label: string): string {
  const lowerLabel = label.toLowerCase();
  
  // Clothing
  if (['shirt', 'pants', 'jeans', 'jacket', 'coat', 'sweater', 'shorts', 'shoe', 'sneaker', 'boot'].some(term => lowerLabel.includes(term))) {
    return 'Clothing';
  }
  
  // Electronics
  if (['phone', 'laptop', 'tablet', 'computer', 'headphones', 'speaker', 'charger'].some(term => lowerLabel.includes(term))) {
    return 'Electronics';
  }
  
  // Toiletries
  if (['bottle', 'container', 'spray', 'cream', 'lotion'].some(term => lowerLabel.includes(term))) {
    return 'Toiletries';
  }
  
  // Accessories
  if (['glasses', 'sunglasses', 'bag', 'backpack', 'watch', 'jewelry'].some(term => lowerLabel.includes(term))) {
    return 'Accessories';
  }
  
  // Misc
  if (['book', 'magazine', 'publication'].some(term => lowerLabel.includes(term))) {
    return 'Misc';
  }
  
  return 'Misc';
}

/**
 * Check if label is generic and requires manual verification
 */
function isGenericLabel(label: string): boolean {
  const lowerLabel = label.toLowerCase();
  return GENERIC_LABELS.has(lowerLabel) || lowerLabel.length < 4;
}

/**
 * Estimate weight based on item label
 */
function estimateWeight(label: string): number {
  const lowerLabel = label.toLowerCase();

  // Direct estimate
  if (WEIGHT_ESTIMATES[lowerLabel]) {
    return WEIGHT_ESTIMATES[lowerLabel];
  }

  // Partial matching
  for (const [key, weight] of Object.entries(WEIGHT_ESTIMATES)) {
    if (lowerLabel.includes(key) || key.includes(lowerLabel)) {
      return weight;
    }
  }

  // Default estimate
  return 0.5;
}

/**
 * Process image and extract items using Cloud Vision + COCO-SSD
 */
export async function processImage(
  imageElement: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement
): Promise<Array<{ 
  label: string; 
  confidence: number; 
  mappedItem: string | null; 
  estimatedWeight: number;
  isGeneric: boolean;
  inferredCategory: string;
  requiresManualSelection: boolean;
}>> {
  console.log('🔍🔍🔍 ============ AI DETECTION STARTED ============');
  console.log('📊 Image dimensions:', imageElement.width, 'x', imageElement.height);
  console.log('🌐 Online status:', navigator.onLine);
  console.log('🔑 API Key configured:', CLOUD_VISION_API_KEY ? 'YES' : 'NO');
  
  let detections: Array<{ label: string; confidence: number }> = [];

  // Try Cloud Vision first if online and API key configured
  if (navigator.onLine && CLOUD_VISION_API_KEY) {
    console.log('☁️☁️☁️ Trying Cloud Vision API...');
    detections = await detectWithCloudVision(imageElement);
  } else {
    if (!navigator.onLine) console.log('❌ OFFLINE - skipping Cloud Vision');
    if (!CLOUD_VISION_API_KEY) console.log('❌ NO API KEY - skipping Cloud Vision');
  }

  // Fallback to COCO-SSD if Cloud Vision failed or offline
  if (detections.length === 0) {
    console.log('🤖🤖🤖 Using COCO-SSD fallback...');
    const cocoDetections = await detectObjects(imageElement);
    console.log('🤖 COCO-SSD raw detections:', cocoDetections);
    detections = cocoDetections.map(d => ({
      label: d.class,
      confidence: d.score
    }));
    console.log('✅ COCO-SSD processed:', detections.length, 'items');
  }

  // Filter and map detections
  const items = detections
    .filter(detection => detection.confidence > 0.15) // Very low threshold to catch everything
    .map(detection => {
      const label = detection.label;
      const mappedItem = mapLabelToItem(label);
      const estimatedWeight = estimateWeight(label);
      const isGeneric = isGenericLabel(label);
      const inferredCategory = inferCategory(label);
      // Only require manual selection if BOTH generic AND no mapping (not just one)
      // This allows specific labels without direct mapping to still be added
      const requiresManualSelection = isGeneric && mappedItem === null;

      console.log(`  📦 Item: "${label}" | Mapped: "${mappedItem || 'NONE'}" | Generic: ${isGeneric} | Requires Manual: ${requiresManualSelection}`);

      return {
        label,
        confidence: detection.confidence,
        mappedItem,
        estimatedWeight,
        isGeneric,
        inferredCategory,
        requiresManualSelection
      };
    });

  console.log('🎯🎯🎯 FINAL RESULTS:', items.length, 'items');
  console.log('📦 Items:', items);
  console.log('🔍🔍🔍 ============ AI DETECTION COMPLETE ============');
  
  return items;
}

/**
 * Cleanup resources
 */
export async function cleanupML(): Promise<void> {
  if (model) {
    tf.disposeVariables();
    model = null;
  }
}

/**
 * Check if ML model is loaded
 */
export function isMLModelLoaded(): boolean {
  return model !== null;
}
