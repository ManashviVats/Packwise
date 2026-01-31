import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Alert,
  AlertTitle
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoIcon from '@mui/icons-material/Info';

interface DestinationIntelligenceProps {
  tier: 'budget' | 'mid' | 'luxury';
}

// Simplified destination data
const DESTINATION_DATA: Record<string, {
  priceMultiplier: number;
  availability: string;
  insights: string[];
}> = {
  'budget': {
    priceMultiplier: 0.8,
    availability: 'Walmart, Target, drugstores, Amazon everywhere',
    insights: [
      '✓ Buying toiletries is fine',
      '✓ Clothing is affordable locally',
      '✓ Electronics widely available',
      '⚠️ Quality may vary on budget items'
    ]
  },
  'mid': {
    priceMultiplier: 1.0,
    availability: 'Mall stores, specialty shops, major chains',
    insights: [
      '✓ Most items available locally',
      '≈ Prices similar to home',
      '✓ Good quality/price balance',
      '⚠️ Designer items more expensive'
    ]
  },
  'luxury': {
    priceMultiplier: 1.5,
    availability: 'High-end boutiques, designer stores, luxury department stores',
    insights: [
      '⚠️ Everything costs more',
      '⚠️ Limited affordable options',
      '✓ Premium items available',
      '💡 Pack most items rather than buy'
    ]
  }
};

const DestinationIntelligence: React.FC<DestinationIntelligenceProps> = ({
  tier
}) => {
  const data = DESTINATION_DATA[tier] || DESTINATION_DATA['mid']; // Fallback to mid tier

  return (
    <Card sx={{ mb: 3, backgroundColor: 'info.lighter' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <InfoIcon sx={{ fontSize: 28, color: 'info.main' }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              🗺️ About Your Destination
            </Typography>
            <Typography variant="caption" color="text.secondary">
              What you should know about buying items there
            </Typography>
          </Box>
        </Box>

        <Stack spacing={2}>
          {/* Tier Info */}
          <Box sx={{ backgroundColor: 'rgba(255,255,255,0.7)', p: 1.5, borderRadius: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              💰 Price Level: {tier === 'budget' ? 'Budget-Friendly' : tier === 'mid' ? 'Mid-Range' : 'Luxury'}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Availability:</strong> {data.availability}
            </Typography>
            <Typography variant="body2">
              <strong>Price Multiplier:</strong> {data.priceMultiplier}× of major US cities
            </Typography>
          </Box>

          {/* Key Insights */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              📌 Key Insights for Packing
            </Typography>
            <Stack spacing={0.5}>
              {data.insights.map((insight, idx) => (
                <Typography key={idx} variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  {insight}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Smart Recommendation */}
          {tier === 'luxury' && (
            <Alert severity="warning" icon={<WarningAmberIcon />}>
              <AlertTitle>💡 Pro Tip for Luxury Destinations</AlertTitle>
              Luxury destinations have higher prices. Our algorithm will be aggressive about recommending you BRING rather than BUY. Trust the recommendations!
            </Alert>
          )}

          <Typography variant="caption" color="text.secondary">
            💡 This is a general guide. Actual availability and prices vary. Check local stores when you arrive!
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default DestinationIntelligence;
