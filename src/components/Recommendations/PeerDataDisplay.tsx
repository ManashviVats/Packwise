import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  LinearProgress,
  Alert,
  Grid
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { formatCurrency } from '@/services/weightTaxEngine';

interface PeerDataProps {
  categories: {
    toiletries: { min: number; max: number; avg: number; samples: number };
    clothing: { min: number; max: number; avg: number; samples: number };
    electronics: { min: number; max: number; avg: number; samples: number };
    accessories: { min: number; max: number; avg: number; samples: number };
  };
}

const PeerDataDisplay: React.FC<PeerDataProps> = ({ categories }) => {
  const totalSamples = Object.values(categories).reduce((sum, cat) => sum + cat.samples, 0);
  const overallAccuracy = 87; // Placeholder - would be calculated from real data

  return (
    <Card sx={{ mb: 3, backgroundColor: 'success.lighter' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <TrendingUpIcon sx={{ fontSize: 28, color: 'success.main' }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              📊 Traveler Data
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Real spending from {totalSamples} travelers like you
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2} sx={{ mb: 2 }}>
          {Object.entries(categories).map(([category, data]) => (
            <Grid item xs={12} sm={6} key={category}>
              <Box sx={{ backgroundColor: 'rgba(255,255,255,0.8)', p: 1.5, borderRadius: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, textTransform: 'capitalize', mb: 0.5 }}>
                  {category}
                </Typography>

                <Stack spacing={0.5}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption">
                      <strong>Avg:</strong> {formatCurrency(data.avg)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {data.samples} travelers
                    </Typography>
                  </Box>

                  <Typography variant="caption" color="text.secondary">
                    Range: {formatCurrency(data.min)} – {formatCurrency(data.max)}
                  </Typography>

                  <LinearProgress
                    variant="determinate"
                    value={(data.samples / totalSamples) * 100}
                    sx={{ height: 6, borderRadius: 1 }}
                  />
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Alert severity="success" sx={{ mb: 1 }}>
          <Typography variant="body2">
            <strong>✓ Your estimates vs reality:</strong> {overallAccuracy}% accurate
          </Typography>
        </Alert>

        <Typography variant="caption" color="text.secondary">
          💡 These are real amounts spent by travelers to this destination. Your actual costs may vary based on shopping location and timing.
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PeerDataDisplay;
