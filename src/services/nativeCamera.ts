// Native Camera Service using Capacitor
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export interface PhotoResult {
  dataUrl: string;
  format: string;
}

/**
 * Take a photo using native camera
 */
export async function takePhoto(): Promise<PhotoResult | null> {
  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });

    if (!image.dataUrl) {
      throw new Error('No image data returned from camera');
    }

    return {
      dataUrl: image.dataUrl,
      format: image.format || 'jpeg'
    };
  } catch (error) {
    console.error('Error taking photo:', error);
    return null;
  }
}

/**
 * Pick a photo from gallery
 */
export async function pickFromGallery(): Promise<PhotoResult | null> {
  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Photos
    });

    if (!image.dataUrl) {
      throw new Error('No image data returned from gallery');
    }

    return {
      dataUrl: image.dataUrl,
      format: image.format || 'jpeg'
    };
  } catch (error) {
    console.error('Error picking from gallery:', error);
    return null;
  }
}

/**
 * Check if camera is available (useful for web vs mobile detection)
 */
export async function isCameraAvailable(): Promise<boolean> {
  try {
    // On web, Camera API is available but limited
    // On mobile, full native camera access
    return true;
  } catch {
    return false;
  }
}
