import React, { useState, useRef } from 'react';
import {
  Box,
  Button,
  Card,
  Typography,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Chip,
  Stack,
  Alert,
  ButtonGroup
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import CheckIcon from '@mui/icons-material/Check';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { Item, ItemCategory } from '@/models/types';
import { getCategoryInfo } from '@/models/constants';
import { initializeMLModel, processImage } from '@/services/mlService';
import { estimateProduct, normalizeProductName } from '@/services/productEstimator';
import { takePhoto, pickFromGallery } from '@/services/nativeCamera';
import WeightConfirmationDialog from './WeightConfirmationDialog';

const formatWeight = (lbs: number) => `${lbs.toFixed(1)} lbs`;
const formatCurrency = (usd: number) => `$${usd.toFixed(0)}`;

interface PhotoUploadProps {
  onItemDetected: (item: Item) => void;
  onOpenManualSearch?: (category?: string) => void;
  disabled?: boolean;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ 
  onItemDetected, 
  onOpenManualSearch,
  disabled 
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openWeightDialog, setOpenWeightDialog] = useState(false);
  const [selectedItemForWeight, setSelectedItemForWeight] = useState<{
    item: Item;
    estimatedWeight: number;
    confidence: number;
    isGeneric: boolean;
  } | null>(null);
  const [detectedItems, setDetectedItems] = useState<Array<{
    label: string;
    confidence: number;
    item: Item;
    isGeneric: boolean;
    requiresManualSelection: boolean;
    inferredCategory: string;
  }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleNativeCamera = async () => {
    try {
      setLoading(true);
      setError(null);

      const photo = await takePhoto();
      if (!photo) {
        setError('Camera cancelled or unavailable');
        setLoading(false);
        return;
      }

      await processPhotoData(photo.dataUrl);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setError(`Camera error: ${errorMsg}`);
      setLoading(false);
    }
  };

  const handleNativeGallery = async () => {
    try {
      setLoading(true);
      setError(null);

      const photo = await pickFromGallery();
      if (!photo) {
        setError('Gallery cancelled or unavailable');
        setLoading(false);
        return;
      }

      await processPhotoData(photo.dataUrl);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setError(`Gallery error: ${errorMsg}`);
      setLoading(false);
    }
  };

  const processPhotoData = async (dataUrl: string) => {
    console.log('🟢 [DEBUG] processPhotoData called with dataUrl length:', dataUrl.length);
    try {
      console.log('📸📸📸 ============ PHOTO UPLOAD STARTED ============');
      console.log('📸 Data URL length:', dataUrl.length, 'characters');
      
      // Initialize ML model
      console.log('🔄 [DEBUG] Initializing ML model...');
      await initializeMLModel();
      console.log('✅ [DEBUG] ML model ready');

      // Create image element
      const img = new Image();
      img.onload = async () => {
        try {
          console.log('📸 [DEBUG] Image loaded. Dimensions:', img.width, 'x', img.height);
          console.log('🚀 [DEBUG] Calling processImage()...');
          const items = await processImage(img);
          console.log('✅ [DEBUG] Items detected:', items.length);
          console.log('📦 [DEBUG] Full items data:', items);
          if (items.length === 0) {
            console.error('❌ [DEBUG] No items detected - check console for API errors');
            setError('No items detected. Try a clearer photo or use "Add Any Product".');
            setLoading(false);
            return;
          }

          // Check if all items require manual selection (generic labels)
          const allGeneric = items.every(item => item.requiresManualSelection);
          console.log('🔍 [DEBUG] All items generic?', allGeneric);
          console.log('🔍 [DEBUG] Items requiring manual selection:', items.filter(i => i.requiresManualSelection).length, '/', items.length);
          if (allGeneric && onOpenManualSearch) {
            // Open manual search with inferred category
            const firstCategory = items[0]?.inferredCategory || 'Misc';
            console.log('⚠️ [DEBUG] All items are generic, opening manual search for:', firstCategory);
            setError(`AI detected generic objects. Opening manual search for ${firstCategory}...`);
            setTimeout(() => {
              onOpenManualSearch(firstCategory);
              setLoading(false);
              setError(null);
            }, 1500);
            return;
          }

          // Convert detected items to full Item objects with estimates
          const itemsWithEstimates = items.map(detectedItem => {
            const productName = detectedItem.mappedItem 
              ? detectedItem.mappedItem 
              : normalizeProductName(detectedItem.label);
            const estimate = estimateProduct(productName);
            console.log(`[DEBUG] Mapping detected label "${detectedItem.label}" to product "${productName}". Estimate:`, estimate);
            const fullItem: Item = {
              id: -(Date.now() + Math.random()),
              name: productName,
              category: (detectedItem.inferredCategory as ItemCategory) || estimate.category,
              avgWeightLbs: detectedItem.estimatedWeight,
              basePriceUsd: estimate.estimatedPrice
            };

            return {
              label: detectedItem.label,
              confidence: detectedItem.confidence,
              item: fullItem,
              isGeneric: detectedItem.isGeneric,
              requiresManualSelection: detectedItem.requiresManualSelection,
              inferredCategory: detectedItem.inferredCategory
            };
          });

          console.log('🎉🎉🎉 Setting detected items and opening dialog!');
          console.log('📋 Items with estimates:', itemsWithEstimates);
          setDetectedItems(itemsWithEstimates);
          console.log('🚪 Opening dialog...');
          setOpenDialog(true);
          setLoading(false);
          console.log('✅ Dialog should now be visible!');
        } catch (err) {
          const errorMsg = err instanceof Error ? err.message : 'Unknown error';
          setError(`Failed to process image: ${errorMsg}`);
          console.error('Image processing error:', err);
          setLoading(false);
        }
      };

      img.onerror = () => {
        setError('Failed to load image. Please try a different photo.');
        setLoading(false);
      };

      img.src = dataUrl;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      console.error('Photo processing error:', err);
      setError(`Error: ${errorMsg}`);
      setLoading(false);
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log('📁📁📁 File selected:', file.name, 'Size:', file.size, 'bytes', 'Type:', file.type);

    try {
      setLoading(true);
      setError(null);

      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      console.log('📁 File converted to data URL, length:', dataUrl.length);
      await processPhotoData(dataUrl);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      console.error('❌❌❌ Photo upload error:', err);
      setError(`Error: ${errorMsg}`);
      setLoading(false);
    }
  };

  const handleSelectDetectedItem = (detectedItem: typeof detectedItems[0]) => {
    console.log('👆👆👆 [PHOTO] Item clicked:', detectedItem.item.name);
    console.log('👆 [PHOTO] Item details:', detectedItem.item);
    console.log('👆 [PHOTO] Confidence:', detectedItem.confidence, '| Generic:', detectedItem.isGeneric);
    
    // If generic or low confidence, show weight confirmation dialog
    if (detectedItem.isGeneric || detectedItem.confidence < 0.7) {
      console.log('⚠️ [PHOTO] Low confidence, showing weight dialog');
      setSelectedItemForWeight({
        item: detectedItem.item,
        estimatedWeight: detectedItem.item.avgWeightLbs,
        confidence: detectedItem.confidence,
        isGeneric: detectedItem.isGeneric
      });
      setOpenWeightDialog(true);
      setOpenDialog(false);
    } else {
      console.log('✅ [PHOTO] High confidence, adding directly');
      console.log('🚀 [PHOTO] Calling onItemDetected with:', detectedItem.item);
      onItemDetected(detectedItem.item);
      console.log('✅ [PHOTO] onItemDetected returned, closing dialog');
      setOpenDialog(false);
      setDetectedItems([]);
      setError(null);
    }
  };

  const handleWeightConfirmed = (confirmedWeight: number) => {
    if (selectedItemForWeight) {
      const updatedItem: Item = {
        ...selectedItemForWeight.item,
        avgWeightLbs: confirmedWeight
      };
      onItemDetected(updatedItem);
      setOpenWeightDialog(false);
      setSelectedItemForWeight(null);
      setDetectedItems([]);
      setError(null);
    }
  };

  const handleWeightCancelled = () => {
    setOpenWeightDialog(false);
    setSelectedItemForWeight(null);
    setOpenDialog(true); // Go back to detection dialog
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDetectedItems([]);
  };

  const handleManualSearchFromDialog = () => {
    if (detectedItems.length > 0 && onOpenManualSearch) {
      onOpenManualSearch(detectedItems[0].inferredCategory);
    }
    setOpenDialog(false);
    setDetectedItems([]);
  };

  return (
    <Box>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        disabled={disabled}
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Card sx={{ textAlign: 'center', p: 3 }}>
        <CameraAltIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
        <Typography variant="h6" sx={{ mb: 1 }}>
          📷 Upload a Photo
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Take a photo of an item and our AI will identify it
        </Typography>
        <Alert severity="info" sx={{ mb: 3, textAlign: 'left' }}>
          First upload may take 10-15 seconds to load the AI model. Subsequent uploads are faster!
        </Alert>

        <ButtonGroup variant="contained" fullWidth sx={{ mb: 2 }}>
          <Button
            onClick={handleNativeCamera}
            disabled={disabled || loading}
            startIcon={<CameraAltIcon />}
          >
            Take Photo
          </Button>
          <Button
            onClick={handleNativeGallery}
            disabled={disabled || loading}
            startIcon={<PhotoLibraryIcon />}
          >
            From Gallery
          </Button>
        </ButtonGroup>

        <Button
          variant="outlined"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || loading}
          startIcon={loading ? <CircularProgress size={20} /> : <CameraAltIcon />}
          fullWidth
        >
          {loading ? 'Processing...' : 'Or Choose File (Web)'}
        </Button>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
          Works best with: shoes, books, bottles, clothing
        </Typography>
      </Card>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>✨ Items Detected</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            We found {detectedItems.length} item{detectedItems.length !== 1 ? 's' : ''} in your photo. Tap to add:
          </Typography>
          
          {detectedItems.some(item => item.isGeneric || item.confidence < 0.7) && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <WarningAmberIcon />
                <Typography variant="caption">
                  Some items have low confidence. You'll be asked to confirm weights.
                </Typography>
              </Stack>
            </Alert>
          )}
          
          <List>
            {detectedItems.map((detectedItem, index) => {
              const categoryInfo = getCategoryInfo(detectedItem.item.category);
              const confidenceLevel = detectedItem.confidence > 0.7 ? 'HIGH' : 
                                     detectedItem.confidence > 0.5 ? 'MEDIUM' : 'LOW';
              const confidenceColor = detectedItem.confidence > 0.7 ? 'success' : 
                                     detectedItem.confidence > 0.5 ? 'warning' : 'error';
              
              return (
                <ListItem key={index} disablePadding sx={{ mb: 1 }}>
                  <Card sx={{ width: '100%' }}>
                    <ListItemButton onClick={() => handleSelectDetectedItem(detectedItem)}>
                      <ListItemText
                        primary={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                              {detectedItem.item.name}
                            </Typography>
                            <Chip
                              label={confidenceLevel}
                              size="small"
                              color={confidenceColor}
                              variant="outlined"
                            />
                            {detectedItem.isGeneric && (
                              <Chip
                                label="Requires Verification"
                                size="small"
                                color="warning"
                                icon={<WarningAmberIcon />}
                              />
                            )}
                          </Stack>
                        }
                        secondary={
                          <Box sx={{ mt: 0.5 }}>
                            <Typography variant="caption" color="text.secondary">
                              {categoryInfo.emoji} {categoryInfo.label} • {formatWeight(detectedItem.item.avgWeightLbs)} • {formatCurrency(detectedItem.item.basePriceUsd)}
                            </Typography>
                            <Typography 
                              variant="caption" 
                              display="block"
                              sx={{ 
                                color: detectedItem.isGeneric ? 'warning.main' : 'text.secondary',
                                fontStyle: 'italic'
                              }}
                            >
                              {detectedItem.isGeneric 
                                ? '⚠️ AI detected generic object - weight needs confirmation'
                                : `${(detectedItem.confidence * 100).toFixed(0)}% confidence`}
                            </Typography>
                          </Box>
                        }
                      />
                      <CheckIcon sx={{ color: 'success.main', ml: 1 }} />
                    </ListItemButton>
                  </Card>
                </ListItem>
              );
            })}
          </List>
        </DialogContent>
        <DialogActions>
          {onOpenManualSearch && (
            <Button onClick={handleManualSearchFromDialog} color="primary">
              Search Manually Instead
            </Button>
          )}
          <Button onClick={handleCloseDialog}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {selectedItemForWeight && (
        <WeightConfirmationDialog
          open={openWeightDialog}
          item={selectedItemForWeight.item}
          estimatedWeight={selectedItemForWeight.estimatedWeight}
          confidence={selectedItemForWeight.confidence}
          isGeneric={selectedItemForWeight.isGeneric}
          onConfirm={handleWeightConfirmed}
          onCancel={handleWeightCancelled}
        />
      )}
    </Box>
  );
};

export default PhotoUpload;
