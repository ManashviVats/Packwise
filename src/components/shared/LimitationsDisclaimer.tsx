import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Typography,
  Alert,
  AlertTitle,
  Divider,
  Box,
  Chip
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoIcon from '@mui/icons-material/Info';

interface LimitationsDisclaimerProps {
  open: boolean;
  onClose: () => void;
}

const LimitationsDisclaimer: React.FC<LimitationsDisclaimerProps> = ({
  open,
  onClose
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
        <WarningAmberIcon />
        When PackWise Might Be Wrong
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={2.5}>
          <Alert severity="info">
            <AlertTitle>🤔 We're Smart, But Not Perfect</AlertTitle>
            <Typography variant="body2">
              PackWise is a tool to help you pack smarter, not a replacement for your own judgment. Here's where you should use extra caution.
            </Typography>
          </Alert>

          {/* Fragile Items */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <span>🎸 Fragile Items</span>
              <Chip label="HIGH RISK" size="small" color="error" />
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Instruments, antiques, glassware, collectibles
            </Typography>
            <Typography variant="body2">
              <strong>Our limitation:</strong> We can't estimate damage risk from baggage handling. If it's irreplaceable, just pack it.
            </Typography>
          </Box>

          <Divider />

          {/* Medications */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <span>💊 Prescription Medications</span>
              <Chip label="ALWAYS BRING" size="small" color="success" />
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Any prescription or necessary medication
            </Typography>
            <Typography variant="body2">
              <strong>Our recommendation:</strong> Ignore cost. Pack all medications. Period.
            </Typography>
          </Box>

          <Divider />

          {/* Sentimental */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <span>💎 Sentimental Items</span>
              <Chip label="VALUE > COST" size="small" />
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Photos, jewelry from loved ones, meaningful keepsakes
            </Typography>
            <Typography variant="body2">
              <strong>Our limitation:</strong> We only see cost. If it's irreplaceable to you, pack it.
            </Typography>
          </Box>

          <Divider />

          {/* Bulk Items */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              📦 Oversized Items
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Tents, coolers, sports equipment, luggage
            </Typography>
            <Typography variant="body2">
              <strong>Our limitation:</strong> Weight estimates might be high. Check actual specs before trusting our calculation.
            </Typography>
          </Box>

          <Divider />

          {/* Extreme Destinations */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              🌍 Extreme Destinations
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Remote areas, international, developing countries, Antarctica
            </Typography>
            <Typography variant="body2">
              <strong>Our limitation:</strong> Our data is US-centric. Availability & prices vary wildly. Do local research.
            </Typography>
          </Box>

          <Divider />

          {/* Price Volatility */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              📊 Price Changes
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Seasonal spikes, sales, availability fluctuations
            </Typography>
            <Typography variant="body2">
              <strong>Our limitation:</strong> Prices update every few weeks. A sudden heatwave or sale could change everything.
            </Typography>
          </Box>

          <Divider />

          {/* The Bottom Line */}
          <Alert severity="success" icon={<InfoIcon />}>
            <AlertTitle>✅ What We're Actually Good At</AlertTitle>
            <Stack spacing={0.5}>
              <Typography variant="body2">
                ✓ Toiletries (widely available, generic)
              </Typography>
              <Typography variant="body2">
                ✓ Common clothing (can buy anywhere)
              </Typography>
              <Typography variant="body2">
                ✓ Electronics (same brands everywhere)
              </Typography>
              <Typography variant="body2">
                ✓ Accessories (easy to replace)
              </Typography>
            </Stack>
          </Alert>

          <Alert severity="warning">
            <Typography variant="body2">
              <strong>Golden rule:</strong> If your gut says "pack it", pack it. PackWise is data. Your intuition is wisdom.
            </Typography>
          </Alert>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained">
          I Understand
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LimitationsDisclaimer;
