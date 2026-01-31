import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Stack,
  Chip,
  Divider,
  Alert
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { formatCurrency, formatWeight } from '@/services/weightTaxEngine';
import { Recommendation } from '@/models/types';

interface CalculationExplainerProps {
  open: boolean;
  onClose: () => void;
  item: {
    itemName?: string;
    name?: string;
    weight?: number;
    itemWeight?: number;
    carryCost: number;
    destinationCost: number;
    recommendation: Recommendation;
  } | null;
  airline: { name: string; carryCost: number } | null;
}

const CalculationExplainer: React.FC<CalculationExplainerProps> = ({
  open,
  onClose,
  item,
  airline
}) => {
  if (!item) return null;

  const carryCostPercent = (item.carryCost / item.destinationCost * 100).toFixed(0);
  const savings = Math.abs(item.destinationCost - item.carryCost);
  const threshold = item.destinationCost * 0.7; // 70% threshold for BRING

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
        <InfoIcon />
        Why Should You {item.recommendation}?
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={3}>
          {/* Item Summary */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {item.itemName || item.name || 'Item'}
            </Typography>
            <Stack direction="row" spacing={1}>
              <Chip label={`${formatWeight(item.itemWeight || item.weight || 0)}`} size="small" />
              <Chip label={item.recommendation} color="primary" size="small" />
            </Stack>
          </Box>

          <Divider />

          {/* Carry Cost Breakdown */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              📤 Carry Cost (Pack It)
            </Typography>
            <Alert severity="info" sx={{ mb: 1 }}>
              <Stack spacing={0.5}>
                <Typography variant="body2">
                  Weight: {formatWeight(item.itemWeight ?? item.weight ?? 0)} × ${airline?.carryCost || 2}/lb
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: 'error.main' }}>
                  = {formatCurrency(item.carryCost)}
                </Typography>
              </Stack>
            </Alert>
            <Typography variant="caption" color="text.secondary">
              Cost to pack based on {airline?.name} baggage fees and weight
            </Typography>
          </Box>

          {/* Destination Cost Breakdown */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              🏪 Destination Cost (Buy It There)
            </Typography>
            <Alert severity="warning" sx={{ mb: 1 }}>
              <Stack spacing={0.5}>
                <Typography variant="body2">
                  Typical retail price at destination
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: 'warning.dark' }}>
                  = {formatCurrency(item.destinationCost)}
                </Typography>
              </Stack>
            </Alert>
            <Typography variant="caption" color="text.secondary">
              Based on local retail prices. May vary by location.
            </Typography>
          </Box>

          <Divider />

          {/* Decision Logic */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              🧠 The Decision
            </Typography>

            {item.recommendation === 'BRING' ? (
              <Alert severity="success">
                <Stack spacing={1}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ✅ <strong>BRING</strong> — Packing is cheaper
                  </Typography>
                  <Box sx={{ backgroundColor: 'rgba(0,0,0,0.05)', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                      Carry Cost: <strong>{formatCurrency(item.carryCost)}</strong> ({carryCostPercent}% of destination)
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                      Threshold: <strong>{formatCurrency(threshold)}</strong> (70% of destination)
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      {formatCurrency(item.carryCost)} &lt; {formatCurrency(threshold)} ✓
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    <strong>You save {formatCurrency(savings)}</strong> by packing this item.
                  </Typography>
                </Stack>
              </Alert>
            ) : item.recommendation === 'BUY' ? (
              <Alert severity="warning">
                <Stack spacing={1}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    🛍️ <strong>BUY</strong> — Destination is cheaper
                  </Typography>
                  <Box sx={{ backgroundColor: 'rgba(0,0,0,0.05)', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                      Carry Cost: <strong>{formatCurrency(item.carryCost)}</strong>
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                      Destination Cost: <strong>{formatCurrency(item.destinationCost)}</strong>
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      {formatCurrency(item.carryCost)} &gt; {formatCurrency(item.destinationCost)}
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    <strong>You save {formatCurrency(savings)}</strong> by buying there.
                  </Typography>
                </Stack>
              </Alert>
            ) : (
              <Alert severity="error">
                <Stack spacing={1}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ⏭️ <strong>SKIP</strong> — Don't pack or buy
                  </Typography>
                  <Box sx={{ backgroundColor: 'rgba(0,0,0,0.05)', p: 1.5, borderRadius: 1 }}>
                    <Typography variant="caption" display="block">
                      Both options are expensive relative to category.
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    <strong>Save {formatCurrency(item.destinationCost)}</strong> by skipping entirely.
                  </Typography>
                </Stack>
              </Alert>
            )}
          </Box>

          <Alert severity="info" icon={<InfoIcon />}>
            <Typography variant="caption">
              💡 <strong>Tip:</strong> These are estimates based on average prices. Your local prices may vary. Always use common sense!
            </Typography>
          </Alert>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Got it</Button>
      </DialogActions>
    </Dialog>
  );
};

export default CalculationExplainer;
