import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Alert,
  Stack,
  keyframes
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { startTrip } from '@/store/slices/tripSlice';
import { DESTINATION_TIERS } from '@/models/types';
import { DestinationTier, AirlineCode } from '@/models/types';
import { RootState } from '@/store/store';
import DestinationTierOption from './DestinationTierOption';
import PublicIcon from '@mui/icons-material/Public';

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
`;

const slideInDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const staggerIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const floatLeftDown = keyframes`
  0% { top: -300px; opacity: 0; }
  5% { opacity: 0.4; }
  95% { opacity: 0.4; }
  100% { top: calc(100% + 300px); opacity: 0; }
`;

const floatRightUp = keyframes`
  0% { bottom: -300px; opacity: 0; }
  5% { opacity: 0.4; }
  95% { opacity: 0.4; }
  100% { bottom: calc(100% + 300px); opacity: 0; }
`;

const DestinationTierSelector: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const currentTrip = useSelector((state: RootState) => state.trip.currentTrip);
  const [selectedTier, setSelectedTier] = useState<DestinationTier | null>(currentTrip?.destinationTier ?? null);
  const [error, setError] = useState<string | null>(null);

  console.log('🌍 [DESTINATION] Component mounted');
  console.log('🌍 [DESTINATION] Current trip:', currentTrip);
  console.log('🌍 [DESTINATION] Location state:', location.state);

  const airlineCode = (location.state as { airlineCode?: AirlineCode } | undefined)?.airlineCode ?? currentTrip?.airlineCode;

  console.log('🌍 [DESTINATION] Airline code:', airlineCode);
  console.log('🌍 [DESTINATION] Selected tier:', selectedTier);

  if (!airlineCode) {
    console.error('❌ [DESTINATION] No airline code found!');
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #26619C 0%, #007BA7 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2
        }}
      >
        <Box sx={{ maxWidth: 500, textAlign: 'center', zIndex: 1 }}>
          <Alert
            severity="error"
            sx={{
              backdropFilter: 'blur(10px)',
              backgroundColor: 'rgba(255, 59, 48, 0.1)',
              borderColor: 'rgba(255, 59, 48, 0.3)',
              color: 'white'
            }}
          >
            Please select an airline first
          </Alert>
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate('/airline')}
            sx={{
              mt: 2,
              background: 'linear-gradient(135deg, #007BA7 0%, #87CEEB 100%)',
              color: 'white',
              fontWeight: 600,
              py: 1.5,
              boxShadow: '0 4px 20px rgba(0, 123, 167, 0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #26619C 0%, #007BA7 100%)',
                boxShadow: '0 6px 25px rgba(38, 97, 156, 0.5)'
              }
            }}
          >
            Back to Airline Selection
          </Button>
        </Box>
      </Box>
    );
  }

  const handleContinue = () => {
    console.log('➡️ [DESTINATION] Continue clicked');
    console.log('➡️ [DESTINATION] airlineCode:', airlineCode);
    console.log('➡️ [DESTINATION] selectedTier:', selectedTier);
    
    if (!airlineCode) {
      console.error('❌ [DESTINATION] No airline code, redirecting to airline selector');
      setError('Please select an airline first');
      navigate('/airline');
      return;
    }

    if (!selectedTier) {
      console.error('❌ [DESTINATION] No tier selected');
      setError('Please select a destination tier');
      return;
    }
    
    console.log('✅ [DESTINATION] Dispatching startTrip:', { airlineCode, destinationTier: selectedTier });
    dispatch(startTrip({ airlineCode, destinationTier: selectedTier }));
    console.log('🔀 [DESTINATION] Navigating to /items');
    navigate('/items');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #26619C 0%, #007BA7 50%, #87CEEB 100%)',
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(42, 82, 190, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(135, 206, 235, 0.3) 0%, transparent 50%),
          linear-gradient(135deg, #26619C 0%, #007BA7 50%, #87CEEB 100%)
        `,
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '180px',
          height: '180px',
          left: '2%',
          top: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Ccircle cx='100' cy='100' r='75' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M100 25 Q80 50 80 75 Q80 100 100 125 Q120 100 120 75 Q120 50 100 25 Z' fill='%23E8F4F8' opacity='0.6'/%3E%3Cpath d='M30 100 Q50 80 75 80 Q100 80 100 100 Q100 120 75 120 Q50 120 30 100 Z' fill='%23E8F4F8' opacity='0.5'/%3E%3Cpath d='M100 100 Q120 120 125 145 Q130 170 100 175 Q70 170 75 145 Q80 120 100 100 Z' fill='%23E8F4F8' opacity='0.6'/%3E%3Cellipse cx='100' cy='100' rx='75' ry='15' fill='none' stroke='%23E8F4F8' stroke-width='3' opacity='0.7'/%3E%3Cellipse cx='100' cy='100' rx='75' ry='30' fill='none' stroke='%23E8F4F8' stroke-width='3' opacity='0.6'/%3E%3Cline x1='25' y1='100' x2='175' y2='100' stroke='%23E8F4F8' stroke-width='3' opacity='0.7'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatLeftDown} 20s linear infinite`,
          opacity: 0.4
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '170px',
          height: '170px',
          left: '9%',
          top: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%2300456B' stroke-width='6'/%3E%3Ccircle cx='100' cy='100' r='55' fill='none' stroke='%2300456B' stroke-width='4' opacity='0.6'/%3E%3Cpath d='M100 30 L105 95 L165 110' stroke='%2300456B' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='100' cy='100' r='8' fill='%2300456B'/%3E%3Ctext x='100' y='22' text-anchor='middle' font-size='20' fill='%2300456B' font-weight='bold'%3EN%3C/text%3E%3Ctext x='178' y='105' text-anchor='middle' font-size='16' fill='%2300456B' font-weight='bold'%3EE%3C/text%3E%3Ctext x='100' y='188' text-anchor='middle' font-size='16' fill='%2300456B' font-weight='bold'%3ES%3C/text%3E%3Ctext x='22' y='105' text-anchor='middle' font-size='16' fill='%2300456B' font-weight='bold'%3EW%3C/text%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatLeftDown} 20s linear infinite 3.3s`,
          opacity: 0.4
        },
      }}
    >
      {/* Left Side - Location Pin (top to bottom) */}
      <Box
        sx={{
          position: 'absolute',
          width: '185px',
          height: '185px',
          left: '15%',
          top: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M100 20 Q60 20 40 60 Q20 100 40 140 L100 180 L160 140 Q180 100 160 60 Q140 20 100 20 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Ccircle cx='100' cy='75' r='30' fill='%23E8F4F8' stroke='%2300456B' stroke-width='5'/%3E%3Ccircle cx='100' cy='75' r='15' fill='%2300456B'/%3E%3Cpath d='M100 180 L90 190 L100 195 L110 190 Z' fill='%2300456B' opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatLeftDown} 20s linear infinite 6.6s`,
          opacity: 0.4
        }}
      />
      {/* Left Side - Rolled Map (top to bottom) */}
      <Box
        sx={{
          position: 'absolute',
          width: '170px',
          height: '170px',
          left: '5%',
          top: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M40 50 Q45 35 60 40 L140 40 Q155 35 160 50 L160 150 Q155 165 140 160 L60 160 Q45 165 40 150 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M50 70 L150 70 L150 140 L50 140 Z' fill='%23E8F4F8' opacity='0.6'/%3E%3Cpath d='M50 110 Q80 90 110 110 T150 110' stroke='%2300456B' stroke-width='5' fill='none'/%3E%3Ccircle cx='80' cy='95' r='6' fill='%2300456B'/%3E%3Cpath d='M120 125 L135 140 L150 125' stroke='%2300456B' stroke-width='5' fill='none'/%3E%3Cpath d='M40 150 Q50 140 60 150 Q70 160 80 150' stroke='%2300456B' stroke-width='6' fill='none'/%3E%3Cpath d='M160 50 Q170 60 160 70' stroke='%2300456B' stroke-width='6' fill='none'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatLeftDown} 20s linear infinite 9.9s`,
          opacity: 0.4
        }}
      />
      {/* Left Side - Mountain Silhouette (top to bottom) */}
      <Box
        sx={{
          position: 'absolute',
          width: '175px',
          height: '175px',
          left: '12%',
          top: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M20 150 L70 60 L110 120 L140 80 L180 150 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M70 60 L95 100 L115 70 L140 120 L160 90 L180 150' stroke='%23E8F4F8' stroke-width='6' fill='none' opacity='0.6'/%3E%3Ccircle cx='60' cy='60' r='12' fill='%23E8F4F8' opacity='0.6'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatLeftDown} 20s linear infinite 13.2s`,
          opacity: 0.4
        }}
      />
      {/* Left Side - Hot Air Balloon (top to bottom) */}
      <Box
        sx={{
          position: 'absolute',
          width: '165px',
          height: '165px',
          left: '18%',
          top: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M100 25 C60 25 40 65 40 95 C40 135 65 150 100 150 C135 150 160 135 160 95 C160 65 140 25 100 25 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M60 90 C80 80 120 80 140 90' stroke='%23E8F4F8' stroke-width='6' fill='none' opacity='0.6'/%3E%3Cpath d='M80 110 C90 120 110 120 120 110' stroke='%23E8F4F8' stroke-width='6' fill='none' opacity='0.6'/%3E%3Crect x='85' y='150' width='30' height='25' rx='6' fill='%2300456B' stroke='%2300456B' stroke-width='5'/%3E%3Cline x1='95' y1='150' x2='85' y2='132' stroke='%23E8F4F8' stroke-width='4' opacity='0.7'/%3E%3Cline x1='105' y1='150' x2='100' y2='130' stroke='%23E8F4F8' stroke-width='4' opacity='0.7'/%3E%3Cline x1='115' y1='150' x2='115' y2='132' stroke='%23E8F4F8' stroke-width='4' opacity='0.7'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatLeftDown} 20s linear infinite 16.5s`,
          opacity: 0.4
        }}
      />
      {/* Right Side - Globe (bottom to top) - mirrors left side */}
      <Box
        sx={{
          position: 'absolute',
          width: '180px',
          height: '180px',
          right: '2%',
          bottom: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Ccircle cx='100' cy='100' r='75' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M100 25 Q80 50 80 75 Q80 100 100 125 Q120 100 120 75 Q120 50 100 25 Z' fill='%23E8F4F8' opacity='0.6'/%3E%3Cpath d='M30 100 Q50 80 75 80 Q100 80 100 100 Q100 120 75 120 Q50 120 30 100 Z' fill='%23E8F4F8' opacity='0.5'/%3E%3Cpath d='M100 100 Q120 120 125 145 Q130 170 100 175 Q70 170 75 145 Q80 120 100 100 Z' fill='%23E8F4F8' opacity='0.6'/%3E%3Cellipse cx='100' cy='100' rx='75' ry='15' fill='none' stroke='%23E8F4F8' stroke-width='3' opacity='0.7'/%3E%3Cellipse cx='100' cy='100' rx='75' ry='30' fill='none' stroke='%23E8F4F8' stroke-width='3' opacity='0.6'/%3E%3Cline x1='25' y1='100' x2='175' y2='100' stroke='%23E8F4F8' stroke-width='3' opacity='0.7'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatRightUp} 20s linear infinite`,
          opacity: 0.4
        }}
      />
      {/* Right Side - Compass (bottom to top) - mirrors left side */}
      <Box
        sx={{
          position: 'absolute',
          width: '170px',
          height: '170px',
          right: '9%',
          bottom: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%2300456B' stroke-width='6'/%3E%3Ccircle cx='100' cy='100' r='55' fill='none' stroke='%2300456B' stroke-width='4' opacity='0.6'/%3E%3Cpath d='M100 30 L105 95 L165 110' stroke='%2300456B' stroke-width='5' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='100' cy='100' r='8' fill='%2300456B'/%3E%3Ctext x='100' y='22' text-anchor='middle' font-size='20' fill='%2300456B' font-weight='bold'%3EN%3C/text%3E%3Ctext x='178' y='105' text-anchor='middle' font-size='16' fill='%2300456B' font-weight='bold'%3EE%3C/text%3E%3Ctext x='100' y='188' text-anchor='middle' font-size='16' fill='%2300456B' font-weight='bold'%3ES%3C/text%3E%3Ctext x='22' y='105' text-anchor='middle' font-size='16' fill='%2300456B' font-weight='bold'%3EW%3C/text%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatRightUp} 20s linear infinite 3.3s`,
          opacity: 0.4
        }}
      />
      {/* Right Side - Location Pin (bottom to top) - mirrors left side */}
      <Box
        sx={{
          position: 'absolute',
          width: '185px',
          height: '185px',
          right: '15%',
          bottom: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M100 20 Q60 20 40 60 Q20 100 40 140 L100 180 L160 140 Q180 100 160 60 Q140 20 100 20 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Ccircle cx='100' cy='75' r='30' fill='%23E8F4F8' stroke='%2300456B' stroke-width='5'/%3E%3Ccircle cx='100' cy='75' r='15' fill='%2300456B'/%3E%3Cpath d='M100 180 L90 190 L100 195 L110 190 Z' fill='%2300456B' opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatRightUp} 20s linear infinite 6.6s`,
          opacity: 0.4
        }}
      />
      {/* Right Side - Rolled Map (bottom to top) - mirrors left side */}
      <Box
        sx={{
          position: 'absolute',
          width: '170px',
          height: '170px',
          right: '5%',
          bottom: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M40 50 Q45 35 60 40 L140 40 Q155 35 160 50 L160 150 Q155 165 140 160 L60 160 Q45 165 40 150 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M50 70 L150 70 L150 140 L50 140 Z' fill='%23E8F4F8' opacity='0.6'/%3E%3Cpath d='M50 110 Q80 90 110 110 T150 110' stroke='%2300456B' stroke-width='5' fill='none'/%3E%3Ccircle cx='80' cy='95' r='6' fill='%2300456B'/%3E%3Cpath d='M120 125 L135 140 L150 125' stroke='%2300456B' stroke-width='5' fill='none'/%3E%3Cpath d='M40 150 Q50 140 60 150 Q70 160 80 150' stroke='%2300456B' stroke-width='6' fill='none'/%3E%3Cpath d='M160 50 Q170 60 160 70' stroke='%2300456B' stroke-width='6' fill='none'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatRightUp} 20s linear infinite 9.9s`,
          opacity: 0.4
        }}
      />
      {/* Right Side - Mountain Silhouette (bottom to top) - mirrors left side */}
      <Box
        sx={{
          position: 'absolute',
          width: '175px',
          height: '175px',
          right: '12%',
          bottom: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M20 150 L70 60 L110 120 L140 80 L180 150 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M70 60 L95 100 L115 70 L140 120 L160 90 L180 150' stroke='%23E8F4F8' stroke-width='6' fill='none' opacity='0.6'/%3E%3Ccircle cx='60' cy='60' r='12' fill='%23E8F4F8' opacity='0.6'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatRightUp} 20s linear infinite 13.2s`,
          opacity: 0.4
        }}
      />
      {/* Right Side - Hot Air Balloon (bottom to top) - mirrors left side */}
      <Box
        sx={{
          position: 'absolute',
          width: '165px',
          height: '165px',
          right: '18%',
          bottom: '-300px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg fill='%2300456B'%3E%3Cpath d='M100 25 C60 25 40 65 40 95 C40 135 65 150 100 150 C135 150 160 135 160 95 C160 65 140 25 100 25 Z' fill='%2300456B' stroke='%2300456B' stroke-width='6'/%3E%3Cpath d='M60 90 C80 80 120 80 140 90' stroke='%23E8F4F8' stroke-width='6' fill='none' opacity='0.6'/%3E%3Cpath d='M80 110 C90 120 110 120 120 110' stroke='%23E8F4F8' stroke-width='6' fill='none' opacity='0.6'/%3E%3Crect x='85' y='150' width='30' height='25' rx='6' fill='%2300456B' stroke='%2300456B' stroke-width='5'/%3E%3Cline x1='95' y1='150' x2='85' y2='132' stroke='%23E8F4F8' stroke-width='4' opacity='0.7'/%3E%3Cline x1='105' y1='150' x2='100' y2='130' stroke='%23E8F4F8' stroke-width='4' opacity='0.7'/%3E%3Cline x1='115' y1='150' x2='115' y2='132' stroke='%23E8F4F8' stroke-width='4' opacity='0.7'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${floatRightUp} 20s linear infinite 16.5s`,
          opacity: 0.4
        }}
      />
      <Box sx={{ maxWidth: 700, width: '100%', zIndex: 1 }}>
        {/* Header */}
        <Box
          sx={{
            textAlign: 'center',
            mb: 4,
            animation: `${slideInDown} 0.6s ease-out`
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              mb: 2
            }}
          >
            <PublicIcon
              sx={{
                fontSize: 45,
                color: 'white',
                animation: `${float} 3s ease-in-out infinite`
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                color: 'white',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              Destination Cost Level
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1.1rem'
            }}
          >
            Help us estimate replacement costs for your destination
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 3,
              animation: `${slideInDown} 0.4s ease-out`,
              backdropFilter: 'blur(10px)',
              backgroundColor: 'rgba(255, 59, 48, 0.1)',
              borderColor: 'rgba(255, 59, 48, 0.3)',
              color: 'white'
            }}
          >
            {error}
          </Alert>
        )}

        <Stack
          spacing={2}
          sx={{ mb: 3 }}
        >
          {(Object.entries(DESTINATION_TIERS) as [DestinationTier, typeof DESTINATION_TIERS[DestinationTier]][]).map(
            ([tier, info], index) => (
              <Box
                key={tier}
                sx={{
                  animation: `${staggerIn} 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                <DestinationTierOption
                  tier={tier}
                  info={info}
                  selected={selectedTier === tier}
                  onSelect={() => setSelectedTier(tier)}
                />
              </Box>
            )
          )}
        </Stack>

        <Button
          fullWidth
          size="large"
          variant="contained"
          onClick={handleContinue}
          disabled={!selectedTier}
        sx={{
          background: selectedTier
            ? 'linear-gradient(135deg, #007BA7 0%, #87CEEB 100%)'
            : 'rgba(255, 255, 255, 0.3)',
          color: 'white',
          fontWeight: 600,
          fontSize: '1.1rem',
          py: 1.5,
          borderRadius: 2,
          textTransform: 'none',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          transition: 'all 0.3s ease',
          boxShadow: selectedTier ? '0 4px 20px rgba(0, 123, 167, 0.4)' : 'none',
          '&:hover': {
            transform: selectedTier ? 'translateY(-2px)' : 'none',
            boxShadow: selectedTier ? '0 8px 30px rgba(0, 123, 167, 0.5), 0 0 40px rgba(135, 206, 235, 0.3)' : 'none',
            background: selectedTier ? 'linear-gradient(135deg, #2A52BE 0%, #87CEEB 100%)' : 'rgba(255, 255, 255, 0.3)'
          },
          '&:disabled': {
            color: 'rgba(255, 255, 255, 0.5)'
          }
        }}
        >
        Continue to Items
        </Button>
      </Box>
    </Box>
  );
};

export default DestinationTierSelector;
