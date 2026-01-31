// Risk Assessment Card Component
// Displays baggage risk zone with explanations and worst-case scenarios

import React from 'react';
import {
  Box,
  Card,
  Typography,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  InfoOutlined as InfoIcon,
} from '@mui/icons-material';
import { RiskAssessment, getRiskColor } from '@/models/riskClassifier';

interface RiskAssessmentCardProps {
  risk: RiskAssessment;
  itemName: string;
  itemWeight: number;
  compact?: boolean;
}

export const RiskAssessmentCard: React.FC<RiskAssessmentCardProps> = ({
  risk,
  itemName,
  itemWeight,
  compact = false,
}) => {
  const riskColor = getRiskColor(risk.zone);
  const RiskIconComponent = 
    risk.zone === 'GREEN' ? CheckIcon :
    risk.zone === 'YELLOW' ? WarningIcon : ErrorIcon;

  if (compact) {
    return (
      <Card
        sx={{
          p: 2,
          background: `linear-gradient(135deg, ${riskColor}15 0%, ${riskColor}05 100%)`,
          border: `2px solid ${riskColor}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          <RiskIconComponent sx={{ fontSize: 32, color: riskColor }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: riskColor }}>
              {risk.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {itemName} • {itemWeight}kg
            </Typography>
          </Box>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {risk.explanation}
        </Typography>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        p: 3,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(250,250,255,0.98) 100%)',
        backdropFilter: 'blur(10px)',
        border: `2px solid ${riskColor}`,
      }}
    >
      {/* Header with Risk Zone */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${riskColor}20`,
          }}
        >
          <RiskIconComponent sx={{ fontSize: 36, color: riskColor }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: riskColor, mb: 0.5 }}>
            {risk.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {itemName} • {itemWeight}kg
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Confidence:
            </Typography>
            <LinearProgress
              variant="determinate"
              value={risk.confidence * 100}
              sx={{
                width: 80,
                height: 6,
                borderRadius: 1,
                bgcolor: 'rgba(0,0,0,0.1)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: riskColor,
                },
              }}
            />
            <Typography variant="caption" fontWeight={600}>
              {(risk.confidence * 100).toFixed(0)}%
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Explanation */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
          {risk.explanation}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          {risk.recommendation}
        </Typography>
      </Box>

      {/* Fee Estimates */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          Potential Overweight Fees
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, mb: 1 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Likely Cost
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              ${risk.likelyFee.min} - ${risk.likelyFee.max}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Worst Case
            </Typography>
            <Typography variant="h6" fontWeight={700} color="error.main">
              ${risk.worstCaseFee.min} - ${risk.worstCaseFee.max}
            </Typography>
          </Box>
        </Box>
        <Typography variant="caption" color="text.secondary">
          Actual fees depend on enforcement. These are estimates only.
        </Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Contributing Factors */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          What Influences This Assessment
        </Typography>
        <List dense>
          {risk.factors.map((factor, index) => (
            <ListItem key={index} sx={{ py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <InfoIcon fontSize="small" sx={{ color: 'text.secondary' }} />
              </ListItemIcon>
              <ListItemText
                primary={factor}
                primaryTypographyProps={{
                  variant: 'body2',
                  color: 'text.secondary',
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Disclaimer */}
      <Alert severity="info" icon={<InfoIcon />} sx={{ fontSize: '0.85rem' }}>
        <Typography variant="body2" fontWeight={600} gutterBottom>
          How We Calculate This
        </Typography>
        <Typography variant="caption">
          This assessment combines airline policy data, fare class adjustments, historical enforcement patterns,
          and your item weight. Actual enforcement varies significantly by airport, gate agent, flight load,
          and time of year. <strong>These are estimates, not guarantees.</strong> Always budget for worst-case
          scenarios and verify current policies with your airline.
        </Typography>
      </Alert>
    </Card>
  );
};

export default RiskAssessmentCard;
