// Enhanced Recommendation Card
// Shows explanation-based recommendations with trade-offs and worst-case scenarios

import React from 'react';
import {
  Box,
  Card,
  Typography,
  Chip,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress,
} from '@mui/material';
import {
  Flight as BringIcon,
  ShoppingCart as BuyIcon,
  Block as SkipIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  InfoOutlined as InfoIcon,
} from '@mui/icons-material';
import { EnhancedTripItem } from '@/services/weightTaxEngineV2';
import { Recommendation } from '@/models/types';

interface EnhancedRecommendationCardProps {
  tripItem: EnhancedTripItem;
  itemName: string;
}

export const EnhancedRecommendationCard: React.FC<EnhancedRecommendationCardProps> = ({
  tripItem,
  itemName,
}) => {
  // Determine colors and icons based on recommendation
  const getRecommendationColor = (rec: Recommendation) => {
    switch (rec) {
      case 'BRING': return '#4caf50';
      case 'BUY': return '#2196f3';
      case 'SKIP': return '#ff9800';
      default: return '#757575';
    }
  };

  const getRecommendationIcon = (rec: Recommendation) => {
    switch (rec) {
      case 'BRING': return BringIcon;
      case 'BUY': return BuyIcon;
      case 'SKIP': return SkipIcon;
      default: return InfoIcon;
    }
  };

  const color = getRecommendationColor(tripItem.recommendation);
  const IconComponent = getRecommendationIcon(tripItem.recommendation);

  // Format recommendation text
  const recommendationText = {
    BRING: 'Bring from home',
    BUY: 'Buy at destination',
    SKIP: 'Skip or reconsider',
  }[tripItem.recommendation];

  return (
    <Card
      sx={{
        p: 3,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,245,255,0.98) 100%)',
        backdropFilter: 'blur(10px)',
        border: `2px solid ${color}40`,
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Box
          sx={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${color}20`,
          }}
        >
          <IconComponent sx={{ fontSize: 28, color }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color }}>
            {recommendationText}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {itemName}
          </Typography>
        </Box>
        {tripItem.confidence && (
          <Chip
            label={`${(tripItem.confidence * 100).toFixed(0)}% confidence`}
            size="small"
            sx={{
              bgcolor: `${color}20`,
              color,
              fontWeight: 600,
            }}
          />
        )}
      </Box>

      {/* Explanation */}
      {tripItem.explanation && (
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 2 }}>
          <Typography variant="body2">
            {tripItem.explanation}
          </Typography>
        </Alert>
      )}

      {/* Cost Ranges */}
      {(tripItem.carryFeeRange || tripItem.destinationPriceRange) && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Cost Comparison
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {/* Carry Fee */}
            {tripItem.carryFeeRange && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Overweight Fee
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    ${tripItem.carryFeeRange.min} - ${tripItem.carryFeeRange.max}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={50}
                  sx={{
                    height: 6,
                    borderRadius: 1,
                    bgcolor: 'rgba(244,67,54,0.2)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#f44336',
                    },
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  Typically ${tripItem.carryFeeRange.likely}
                </Typography>
              </Box>
            )}

            {/* Destination Price */}
            {tripItem.destinationPriceRange && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Local Purchase Price
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    ${tripItem.destinationPriceRange.min} - ${tripItem.destinationPriceRange.max}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={50}
                  sx={{
                    height: 6,
                    borderRadius: 1,
                    bgcolor: 'rgba(33,150,243,0.2)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#2196f3',
                    },
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  Typically ${tripItem.destinationPriceRange.likely}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      )}

      <Divider sx={{ my: 2 }} />

      {/* Reasoning */}
      {tripItem.reasoning && tripItem.reasoning.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Why This Recommendation
          </Typography>
          <List dense>
            {tripItem.reasoning.map((reason, index) => (
              <ListItem key={index} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <CheckIcon fontSize="small" sx={{ color }} />
                </ListItemIcon>
                <ListItemText
                  primary={reason}
                  primaryTypographyProps={{
                    variant: 'body2',
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      )}

      {/* Worst Case Scenario */}
      {tripItem.worstCase && (
        <Box>
          <Alert severity="warning" icon={<WarningIcon />}>
            <Typography variant="body2" fontWeight={600} gutterBottom>
              Worst Case Scenario
            </Typography>
            <Typography variant="caption">
              {tripItem.worstCase}
            </Typography>
          </Alert>
        </Box>
      )}

      {/* Risk Assessment (if available) */}
      {tripItem.risk && (
        <Box sx={{ mt: 2 }}>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Risk Assessment
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Chip
              label={tripItem.risk.zone}
              size="small"
              sx={{
                bgcolor: tripItem.risk.zone === 'GREEN' ? '#4caf5020' : 
                         tripItem.risk.zone === 'YELLOW' ? '#ff980020' : '#f4433620',
                color: tripItem.risk.zone === 'GREEN' ? '#4caf50' :
                       tripItem.risk.zone === 'YELLOW' ? '#ff9800' : '#f44336',
                fontWeight: 600,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {tripItem.risk.title}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {tripItem.risk.explanation}
          </Typography>
        </Box>
      )}

      {/* Disclaimer */}
      <Box sx={{ mt: 3 }}>
        <Alert severity="info" icon={<InfoIcon />} sx={{ fontSize: '0.8rem' }}>
          <Typography variant="caption">
            <strong>No guarantees:</strong> This recommendation is based on statistical averages
            and typical airline enforcement patterns. Actual costs and outcomes may vary significantly.
            Always verify current airline policies and budget for worst-case scenarios.
          </Typography>
        </Alert>
      </Box>
    </Card>
  );
};

export default EnhancedRecommendationCard;
