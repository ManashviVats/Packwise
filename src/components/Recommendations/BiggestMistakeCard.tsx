import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Alert } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { formatCurrency, formatWeight } from '@/services/weightTaxEngine';

interface BiggestMistakeCardProps {
  worstItem: {
    name: string;
    carryCost: number;
    destinationCost: number;
    weight: number;
    wastedMoney: number;
  } | null;
}

const BiggestMistakeCard: React.FC<BiggestMistakeCardProps> = ({ worstItem }) => {
  if (!worstItem) return null;

  const isPackingTooExpensive = worstItem.carryCost > worstItem.destinationCost;

  return (
    <Card 
      sx={{ 
        mb: 3, 
        background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
        borderLeft: '6px solid',
        borderColor: 'error.main',
        boxShadow: '0 4px 12px rgba(244, 67, 54, 0.15)'
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <WarningAmberIcon sx={{ color: 'error.dark', fontSize: 36 }} />
          <Box>
            <Typography variant="overline" sx={{ color: 'error.dark', fontWeight: 600, display: 'block', lineHeight: 1 }}>
              🚨 TOP INSIGHT
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, color: 'error.dark' }}>
              Biggest Packing Mistake
            </Typography>
          </Box>
        </Box>

        <Alert severity="error" sx={{ backgroundColor: 'rgba(255,255,255,0.95)', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            {isPackingTooExpensive 
              ? `Packing "${worstItem.name}" will trigger a ${formatCurrency(worstItem.carryCost - worstItem.destinationCost)} penalty`
              : `Don't buy "${worstItem.name}" there — you'll overpay ${formatCurrency(worstItem.wastedMoney)}`}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isPackingTooExpensive
              ? `This ${formatWeight(worstItem.weight)} item triggers baggage fees (${formatCurrency(worstItem.carryCost)}). Buy it at your destination for ~${formatCurrency(worstItem.destinationCost)} instead.`
              : `Bringing this from home costs only ${formatCurrency(worstItem.carryCost)}. Don't waste ${formatCurrency(worstItem.wastedMoney)} buying it there.`}
          </Typography>
        </Alert>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Money at stake
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'error.dark' }}>
              {formatCurrency(worstItem.wastedMoney)}
            </Typography>
          </Box>
          <Chip 
            label={isPackingTooExpensive ? '💡 Buy there instead' : '💡 Pack this one'}
            color="error"
            sx={{ fontWeight: 600, fontSize: '0.875rem', px: 1 }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default BiggestMistakeCard;
