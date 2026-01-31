import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Stack } from '@mui/material';
import { DestinationTier, DestinationTierInfo } from '@/models/types';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import DiamondIcon from '@mui/icons-material/Diamond';

interface DestinationTierOptionProps {
  tier: DestinationTier;
  info: DestinationTierInfo;
  selected: boolean;
  onSelect: () => void;
}

const tierEmojis: Record<DestinationTier, string> = {
  budget: '💰',
  mid: '💵',
  high: '💎'
};

const tierIcons: Record<DestinationTier, React.ReactNode> = {
  budget: <LocalAtmIcon sx={{ fontSize: 32 }} />,
  mid: <EmojiEventsIcon sx={{ fontSize: 32 }} />,
  high: <DiamondIcon sx={{ fontSize: 32 }} />
};

const tierLabels: Record<DestinationTier, string> = {
  budget: 'Budget-Friendly',
  mid: 'Mid-Tier',
  high: 'High-Cost'
};

const DestinationTierOption: React.FC<DestinationTierOptionProps> = ({
  tier,
  info,
  selected,
  onSelect
}) => {
  return (
    <Card
      onClick={onSelect}
      sx={{
        cursor: 'pointer',
        border: selected ? '2px solid' : '1px solid rgba(255, 255, 255, 0.3)',
        borderColor: selected ? '#4facfe' : 'rgba(255, 255, 255, 0.3)',
        backgroundColor: selected
          ? 'rgba(79, 172, 254, 0.15)'
          : 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: selected
            ? 'linear-gradient(90deg, transparent, #4facfe, transparent)'
            : 'transparent',
          opacity: selected ? 1 : 0,
          transition: 'opacity 0.3s ease'
        },
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: selected
            ? '0 15px 30px rgba(79, 172, 254, 0.3)'
            : '0 8px 20px rgba(0, 0, 0, 0.15)',
          borderColor: '#4facfe',
          backgroundColor: 'rgba(79, 172, 254, 0.12)'
        }
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 2
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                p: 1.2,
                borderRadius: 2,
                background: selected
                  ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                  : 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: selected ? 'white' : 'rgba(255, 255, 255, 0.7)'
              }}
            >
              {tierIcons[tier]}
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: 'white',
                  fontSize: '1.15rem'
                }}
              >
                {tierLabels[tier]}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)'
                }}
              >
                {tierEmojis[tier]}
              </Typography>
            </Box>
          </Box>
          <Chip
            label={selected ? '✓ Selected' : 'Available'}
            size="small"
            variant={selected ? 'filled' : 'outlined'}
            sx={{
              background: selected
                ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                : 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              fontWeight: 600
            }}
          />
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255, 255, 255, 0.8)',
            mb: 2,
            lineHeight: 1.6
          }}
        >
          Prices estimated at{' '}
          <span style={{ fontWeight: 700, color: 'white' }}>
            {(info.multiplier * 100).toFixed(0)}%
          </span>{' '}
          of base prices in this tier
        </Typography>

        <Box
          sx={{
            p: 1.5,
            borderRadius: 1.5,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            mb: 2,
            transition: 'all 0.3s ease'
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: 'rgba(255, 255, 255, 0.6)',
              display: 'block',
              mb: 1,
              fontWeight: 600
            }}
          >
            Example Cities
          </Typography>
          <Stack
            direction="row"
            spacing={0.8}
            sx={{ flexWrap: 'wrap', gap: 0.8 }}
          >
            {info.examples.map(city => (
              <Chip
                key={city}
                label={city}
                size="small"
                variant="outlined"
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(79, 172, 254, 0.2)',
                    borderColor: 'rgba(79, 172, 254, 0.5)'
                  }
                }}
              />
            ))}
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DestinationTierOption;
