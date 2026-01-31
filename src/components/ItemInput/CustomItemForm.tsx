import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
  Stack,
  Chip,
  Alert,
  CircularProgress
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SearchIcon from '@mui/icons-material/Search';
import { ItemCategory } from '@/models/types';
import { searchProductDetails, normalizeProductName, getCategoryInfo, getSearchStatus } from '@/services/productEstimator';
import { formatCurrency, formatWeight } from '@/services/weightTaxEngine';

interface CustomItemFormProps {
  onAddItem: (item: {
    name: string;
    category: ItemCategory;
    avgWeightLbs: number;
    basePriceUsd: number;
  }) => void;
  disabled?: boolean;
}

const CustomItemForm: React.FC<CustomItemFormProps> = ({ onAddItem, disabled }) => {
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState<ItemCategory>('misc');
  const [weight, setWeight] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [showEstimate, setShowEstimate] = useState(false);
  const [estimating, setEstimating] = useState(false);
  const [confidence, setConfidence] = useState<'high' | 'medium' | 'low'>('medium');
  const [error, setError] = useState<string | null>(null);

  // Auto-estimate when product name changes
  useEffect(() => {
    if (productName.trim().length >= 3) {
      const debounceTimer = setTimeout(async () => {
        setEstimating(true);
        try {
          const estimate = await searchProductDetails(productName);
          setCategory(estimate.category);
          setWeight(estimate.estimatedWeight.toString());
          setPrice(estimate.estimatedPrice.toString());
          setConfidence(estimate.confidence);
          setShowEstimate(true);
        } catch (err) {
          console.error('Estimation error:', err);
        } finally {
          setEstimating(false);
        }
      }, 800); // Debounce 800ms
      
      return () => clearTimeout(debounceTimer);
    } else {
      setShowEstimate(false);
    }
  }, [productName]);

  const handleAdd = () => {
    const trimmedName = productName.trim();
    
    if (!trimmedName) {
      setError('Please enter a product name');
      return;
    }
    
    if (trimmedName.length < 2) {
      setError('Product name must be at least 2 characters');
      return;
    }

    const weightNum = parseFloat(weight);
    const priceNum = parseFloat(price);

    if (isNaN(weightNum) || weightNum <= 0) {
      setError('Please enter a valid weight');
      return;
    }

    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Please enter a valid price');
      return;
    }

    if (weightNum > 50) {
      setError('Weight seems too high. Max 50 lbs per item.');
      return;
    }

    if (priceNum > 5000) {
      setError('Price seems too high. Max $5000 per item.');
      return;
    }

    const normalizedName = normalizeProductName(trimmedName);

    onAddItem({
      name: normalizedName,
      category,
      avgWeightLbs: weightNum,
      basePriceUsd: priceNum
    });

    // Reset form
    setProductName('');
    setCategory('misc');
    setWeight('');
    setPrice('');
    setShowEstimate(false);
    setError(null);
  };


  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <AutoAwesomeIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h6">Add Any Product</Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Type any product name. We'll auto-suggest weight, price, and category.
          </Typography>
          
          <Alert severity="info" icon={<SearchIcon />} sx={{ fontSize: '0.875rem' }}>
            {getSearchStatus()}
          </Alert>

          {error && (
            <Alert severity="error" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Product Name"
            placeholder="e.g., Nike running shoes, Dyson hair dryer..."
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            autoFocus
            InputProps={{
              endAdornment: estimating ? (
                <InputAdornment position="end">
                  <CircularProgress size={20} />
                </InputAdornment>
              ) : null
            }}
          />

          {showEstimate && !estimating && (
            <Alert 
              severity={confidence === 'high' ? 'success' : confidence === 'medium' ? 'info' : 'warning'} 
              icon={<AutoAwesomeIcon />}
            >
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span>
                    {confidence === 'high' ? '✨ Smart detection' : confidence === 'medium' ? '🎯 Good estimate' : '📊 Basic estimate'}
                  </span>
                  <Chip 
                    label={confidence.toUpperCase()} 
                    size="small" 
                    color={confidence === 'high' ? 'success' : confidence === 'medium' ? 'primary' : 'warning'}
                    sx={{ ml: 'auto' }}
                  />
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {productName.toLowerCase().includes('nike') || productName.toLowerCase().includes('apple') || productName.toLowerCase().includes('dyson') 
                    ? '🏷️ Premium brand detected → price adjusted'
                    : productName.toLowerCase().includes('mini') || productName.toLowerCase().includes('travel')
                    ? '📏 Travel-sized → weight reduced'
                    : 'Based on 200+ product patterns'}
                </Typography>
              </Stack>
            </Alert>
          )}

          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value as ItemCategory)}
            >
              {(['toiletries', 'clothing', 'electronics', 'accessories', 'sports', 'food', 'books', 'medical', 'travel-gear', 'office', 'baby', 'outdoor', 'documents', 'furniture', 'misc'] as ItemCategory[]).map(
                (cat) => {
                  const info = getCategoryInfo(cat);
                  return (
                    <MenuItem key={cat} value={cat}>
                      {info.emoji} {info.label}
                    </MenuItem>
                  );
                }
              )}
            </Select>
          </FormControl>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField
              label="Weight"
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              InputProps={{
                endAdornment: <InputAdornment position="end">lbs</InputAdornment>
              }}
              inputProps={{ min: 0.01, max: 50, step: 0.1 }}
            />
            <TextField
              label="Price"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>
              }}
              inputProps={{ min: 0.01, max: 5000, step: 0.5 }}
            />
          </Box>

          <Box
            sx={{
              p: 1.5,
              backgroundColor: 'primary.light',
              borderRadius: 1,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Box>
              <Typography variant="caption" color="primary.dark">
                Preview
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.dark' }}>
                {normalizeProductName(productName || 'Your Product')}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip
                size="small"
                label={weight ? formatWeight(parseFloat(weight)) : '--'}
                variant="outlined"
              />
              <Chip
                size="small"
                label={price ? formatCurrency(parseFloat(price)) : '--'}
                variant="outlined"
              />
            </Box>
          </Box>

          <Button
            fullWidth
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={handleAdd}
            disabled={disabled || !productName.trim() || !weight || !price}
          >
            Add to Trip
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default CustomItemForm;
