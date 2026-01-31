// Airline Policy Summary Component
// Displays realistic airline baggage policies with disclaimers

import React from 'react';
import {
  Box,
  Card,
  Typography,
  Chip,
  Alert,
  Divider,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  InfoOutlined as InfoIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { getAirlinePolicy } from '@/models/airlinePolicies';
import { FareClass, FARE_CLASS_MODIFIERS, applyFareClassToWeight } from '@/models/fareClassModifiers';

interface AirlinePolicySummaryProps {
  airlineCode: string;
  fareClass?: FareClass;
  compact?: boolean;
}

export const AirlinePolicySummary: React.FC<AirlinePolicySummaryProps> = ({
  airlineCode,
  fareClass = 'economy',
  compact = false,
}) => {
  const policy = getAirlinePolicy(airlineCode);
  const fareModifier = FARE_CLASS_MODIFIERS[fareClass];

  if (!policy) {
    return (
      <Alert severity="warning" icon={<WarningIcon />}>
        Airline policy not available. Please verify directly with {airlineCode}.
      </Alert>
    );
  }

  // Calculate adjusted weight limits with fare class
  const carryOnLimit = policy.carryOn.weightLimit
    ? applyFareClassToWeight(policy.carryOn.weightLimit, fareClass)
    : null;
  const checkedLimit = applyFareClassToWeight(policy.checked.weightLimit, fareClass);

  // Get strictness color
  const getStrictnessColor = (strictness: number) => {
    if (strictness >= 8) return '#f44336'; // Red
    if (strictness >= 6) return '#ff9800'; // Orange
    return '#4caf50'; // Green
  };

  const strictnessColor = getStrictnessColor(policy.reputation.strictness);

  if (compact) {
    return (
      <Card
        sx={{
          p: 2,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,240,255,0.95) 100%)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(100,100,255,0.2)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {policy.airline}
          </Typography>
          <Chip
            label={fareModifier.name}
            size="small"
            sx={{
              bgcolor: 'rgba(100,100,255,0.1)',
              color: '#6366f1',
              fontWeight: 500,
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Checked Limit
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {checkedLimit} kg
            </Typography>
          </Box>
          {carryOnLimit && (
            <Box>
              <Typography variant="caption" color="text.secondary">
                Carry-On Limit
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {carryOnLimit} kg
              </Typography>
            </Box>
          )}
        </Box>

        <Alert severity="info" icon={<InfoIcon />} sx={{ fontSize: '0.85rem' }}>
          <strong>Disclaimer:</strong> Baggage enforcement varies by airport, agent, and flight load. These are estimates only.
        </Alert>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        p: 3,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.98) 100%)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(100,100,255,0.2)',
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            {policy.airline}
          </Typography>
          <Chip
            label={fareModifier.name}
            sx={{
              bgcolor: 'rgba(100,100,255,0.15)',
              color: '#6366f1',
              fontWeight: 600,
            }}
          />
        </Box>
        <Tooltip title="Enforcement Strictness (1-10 scale)">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" sx={{ color: strictnessColor, fontWeight: 700 }}>
              {policy.reputation.strictness}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Strictness
            </Typography>
          </Box>
        </Tooltip>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Weight Limits */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Weight Limits
        </Typography>

        {/* Checked Baggage */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2" color="text.secondary">
              Checked Baggage
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {checkedLimit} kg ({(checkedLimit * 2.20462).toFixed(0)} lbs)
            </Typography>
          </Box>
          <Chip
            label={policy.checked.enforcement}
            size="small"
            icon={
              policy.checked.enforcement === 'strict' ? <ErrorIcon /> :
              policy.checked.enforcement === 'moderate' ? <WarningIcon /> : <CheckIcon />
            }
            sx={{
              bgcolor:
                policy.checked.enforcement === 'strict' ? 'rgba(244,67,54,0.1)' :
                policy.checked.enforcement === 'moderate' ? 'rgba(255,152,0,0.1)' : 'rgba(76,175,80,0.1)',
              color:
                policy.checked.enforcement === 'strict' ? '#f44336' :
                policy.checked.enforcement === 'moderate' ? '#ff9800' : '#4caf50',
            }}
          />
          <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
            {policy.checked.notes}
          </Typography>
        </Box>

        {/* Carry-On */}
        {carryOnLimit && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" color="text.secondary">
                Carry-On
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {carryOnLimit} kg ({(carryOnLimit * 2.20462).toFixed(0)} lbs)
              </Typography>
            </Box>
            <Chip
              label={policy.carryOn.enforcement}
              size="small"
              icon={
                policy.carryOn.enforcement === 'strict' ? <ErrorIcon /> :
                policy.carryOn.enforcement === 'moderate' ? <WarningIcon /> : <CheckIcon />
              }
              sx={{
                bgcolor:
                  policy.carryOn.enforcement === 'strict' ? 'rgba(244,67,54,0.1)' :
                  policy.carryOn.enforcement === 'moderate' ? 'rgba(255,152,0,0.1)' : 'rgba(76,175,80,0.1)',
                color:
                  policy.carryOn.enforcement === 'strict' ? '#f44336' :
                  policy.carryOn.enforcement === 'moderate' ? '#ff9800' : '#4caf50',
              }}
            />
            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
              {policy.carryOn.notes}
            </Typography>
          </Box>
        )}
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Overweight Fees */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Overweight Fees
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, mb: 1 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Per Kg
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              ${policy.overweightFees.perKg.min} - ${policy.overweightFees.perKg.max}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Flat Fee
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              ${policy.overweightFees.flatFee.min} - ${policy.overweightFees.flatFee.max}
            </Typography>
          </Box>
        </Box>
        <Typography variant="caption" color="text.secondary">
          {policy.overweightFees.notes}
        </Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Reputation Metrics */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Enforcement Reputation
        </Typography>
        
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption">Strictness</Typography>
            <Typography variant="caption">{policy.reputation.strictness}/10</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={policy.reputation.strictness * 10}
            sx={{
              height: 8,
              borderRadius: 1,
              bgcolor: 'rgba(0,0,0,0.1)',
              '& .MuiLinearProgress-bar': {
                bgcolor: strictnessColor,
              },
            }}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption">Consistency</Typography>
            <Typography variant="caption">{policy.reputation.consistency}/10</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={policy.reputation.consistency * 10}
            sx={{
              height: 8,
              borderRadius: 1,
              bgcolor: 'rgba(0,0,0,0.1)',
              '& .MuiLinearProgress-bar': {
                bgcolor: '#6366f1',
              },
            }}
          />
        </Box>

        <Typography variant="caption" color="text.secondary">
          {policy.reputation.notes}
        </Typography>
      </Box>

      {/* Fare Class Impact */}
      {fareClass !== 'economy' && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            {fareModifier.name} Benefits
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {fareModifier.notes}
          </Typography>
        </Box>
      )}

      {/* Disclaimer */}
      <Alert severity="warning" icon={<WarningIcon />}>
        <Typography variant="body2" fontWeight={600} gutterBottom>
          Important Disclaimer
        </Typography>
        <Typography variant="caption">
          Baggage enforcement varies significantly by airport, gate agent, flight load, and time of year.
          These estimates are based on traveler reports and published policies, but actual enforcement
          may differ. Always verify current policies directly with {policy.airline} before travel.
          <strong> These are estimates only, not guarantees.</strong>
        </Typography>
      </Alert>
    </Card>
  );
};

export default AirlinePolicySummary;
