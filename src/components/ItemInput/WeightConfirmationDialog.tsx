import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert,
  Stack,
  Chip
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { Item } from '@/models/types';

interface WeightConfirmationDialogProps {
  open: boolean;
  item: Item;
  estimatedWeight: number;
  confidence: number;
  isGeneric: boolean;
  onConfirm: (confirmedWeight: number) => void;
  onCancel: () => void;
}

const WeightConfirmationDialog: React.FC<WeightConfirmationDialogProps> = ({
  open,
  item,
  estimatedWeight,
  confidence,
  isGeneric,
  onConfirm,
  onCancel
}) => {
  const [weight, setWeight] = useState(estimatedWeight.toFixed(1));
  const [error, setError] = useState('');

  const handleConfirm = () => {
    const parsed = parseFloat(weight);
    if (isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid weight greater than 0');
      return;
    }
    if (parsed > 50) {
      setError('Weight seems too high. Most travel items are under 10 lbs');
      return;
    }
    onConfirm(parsed);
  };

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWeight(e.target.value);
    setError('');
  };

  const confidenceLevel = confidence > 0.7 ? 'HIGH' : confidence > 0.5 ? 'MEDIUM' : 'LOW';
  const confidenceColor = confidence > 0.7 ? 'success' : confidence > 0.5 ? 'warning' : 'error';

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" spacing={1} alignItems="center">
          <WarningAmberIcon color="warning" />
          <span>Confirm Weight Estimate</span>
        </Stack>
      </DialogTitle>
      
      <DialogContent>
        {isGeneric && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <strong>Low Confidence Detection:</strong> The AI detected a generic object. 
            Please verify the weight estimate is reasonable for "{item.name}".
          </Alert>
        )}

        <Box sx={{ mb: 3 }}>
          <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
            Detected Item: {item.name}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <Chip 
              label={`${confidenceLevel} Confidence`} 
              color={confidenceColor}
              size="small"
            />
            <Chip 
              label={`${(confidence * 100).toFixed(0)}% match`}
              variant="outlined"
              size="small"
            />
          </Stack>

          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
              🤖 AI Weight Estimate
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700, 
                color: 'warning.main',
                mb: 1
              }}
            >
              ≈ {estimatedWeight.toFixed(1)} lbs
            </Typography>
            <Typography variant="caption" color="text.secondary">
              This is an approximation. Adjust if you know the actual weight.
            </Typography>
          </Alert>
        </Box>

        <TextField
          label="Confirm Weight (lbs)"
          type="number"
          value={weight}
          onChange={handleWeightChange}
          fullWidth
          autoFocus
          inputProps={{ 
            step: 0.1, 
            min: 0.1, 
            max: 50 
          }}
          error={!!error}
          helperText={error || 'Adjust the weight if needed'}
          sx={{ mb: 2 }}
        />

        <Typography variant="caption" color="text.secondary">
          💡 Common weights: Phone charger (0.3 lbs) • T-shirt (0.4 lbs) • Shoes (1.5 lbs) • Jeans (1.2 lbs)
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onCancel} color="inherit">
          Cancel
        </Button>
        <Button 
          onClick={handleConfirm} 
          variant="contained"
          disabled={!!error}
        >
          Confirm & Add Item
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WeightConfirmationDialog;
