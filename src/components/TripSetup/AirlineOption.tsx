import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Stack } from '@mui/material';
import { Airline } from '@/models/types';
import { formatCurrency, formatWeight } from '@/services/weightTaxEngine';
import FlightIcon from '@mui/icons-material/Flight';

interface AirlineOptionProps {
  airline: Airline;
  selected: boolean;
  onSelect: () => void;
}

const AirlineOption: React.FC<AirlineOptionProps> = ({ airline, selected, onSelect }) => {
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
                p: 1,
                borderRadius: 2,
                background: selected
                  ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                  : 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <FlightIcon
                sx={{
                  color: selected ? 'white' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: 24
                }}
              />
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
                {airline.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)'
                }}
              >
                {airline.code}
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

        <Stack spacing={1.5} sx={{ mt: 2 }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 2
            }}
          >
            <Box
              sx={{
                p: 1.5,
                borderRadius: 1.5,
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease'
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500
                }}
              >
                Free Allowance
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 700,
                  color: '#4ade80',
                  fontSize: '1rem'
                }}
              >
                {formatWeight(airline.personalItemLbs)}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  display: 'block',
                  fontSize: '0.7rem',
                  mt: 0.5
                }}
              >
                Always FREE
              </Typography>
            </Box>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 1.5,
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease'
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  display: 'block',
                  mb: 0.5,
                  fontWeight: 500
                }}
              >
                Carry-On Bag
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 700,
                  color:
                    airline.carryOnFee === 0
                      ? '#4ade80'
                      : 'rgba(255, 193, 7, 1)',
                  fontSize: '1rem'
                }}
              >
                {airline.carryOnFee === 0
                  ? '🎉 FREE'
                  : formatCurrency(airline.carryOnFee)}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 1.5,
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              transition: 'all 0.3s ease'
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                display: 'block',
                mb: 0.5,
                fontWeight: 500
              }}
            >
              Checked Bag
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                color: airline.checkedFee === 0 ? '#4ade80' : 'white',
                fontSize: '1rem'
              }}
            >
              {airline.checkedFee === 0
                ? '🎉 FREE'
                : formatCurrency(airline.checkedFee)}
            </Typography>
          </Box>

          {/* Educational disclaimer */}
          <Box
            sx={{
              mt: 1,
              p: 1.5,
              borderRadius: 1.5,
              backgroundColor: 'rgba(255, 193, 7, 0.1)',
              border: '1px solid rgba(255, 193, 7, 0.3)'
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                display: 'block',
                fontSize: '0.75rem',
                lineHeight: 1.4
              }}
            >
              💡 <strong>Note:</strong> {airline.carryOnFee > 0 || airline.checkedFee > 0
                ? 'Bag fees apply even if within weight limits. Not included in ticket price.'
                : 'All bags FREE! Rare airline perk.'}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AirlineOption;
