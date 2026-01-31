import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  keyframes
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { startTrip } from '@/store/slices/tripSlice';
import { getAirlines } from '@/services/database';
import { Airline, AirlineCode } from '@/models/types';
import AirlineOption from './AirlineOption';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(3deg); }
`;

// Phase 1: Diagonal 1 (top-left to bottom-right)
const flyDiag1 = keyframes`
  0% {
    top: -500px;
    left: -500px;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  25% {
    opacity: 1;
  }
  35% {
    opacity: 0;
  }
  100% {
    top: calc(100% + 500px);
    left: calc(100% + 500px);
    opacity: 0;
  }
`;

// Phase 1: Diagonal 2 (bottom-right to top-left)
const flyDiag2 = keyframes`
  0% {
    bottom: -500px;
    right: -500px;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  25% {
    opacity: 1;
  }
  35% {
    opacity: 0;
  }
  100% {
    bottom: calc(100% + 500px);
    right: calc(100% + 500px);
    opacity: 0;
  }
`;

// Phase 2: Diagonal 3 (bottom-left to top-right)
const flyDiag3 = keyframes`
  0% {
    bottom: -500px;
    left: -500px;
    opacity: 0;
  }
  35% {
    opacity: 0;
  }
  45% {
    opacity: 1;
  }
  60% {
    opacity: 1;
  }
  70% {
    opacity: 0;
  }
  100% {
    bottom: calc(100% + 500px);
    left: calc(100% + 500px);
    opacity: 0;
  }
`;

// Phase 2: Diagonal 4 (top-right to bottom-left)
const flyDiag4 = keyframes`
  0% {
    top: -500px;
    right: -500px;
    opacity: 0;
  }
  35% {
    opacity: 0;
  }
  45% {
    opacity: 1;
  }
  60% {
    opacity: 1;
  }
  70% {
    opacity: 0;
  }
  100% {
    top: calc(100% + 500px);
    right: calc(100% + 500px);
    opacity: 0;
  }
`;

// Phase 3: Vertical 1 (top to bottom)
const flyVert1 = keyframes`
  0% {
    top: -500px;
    left: 50%;
    opacity: 0;
  }
  70% {
    opacity: 0;
  }
  80% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    top: calc(100% + 500px);
    left: 50%;
    opacity: 0;
  }
`;

// Phase 3: Vertical 2 (bottom to top)
const flyVert2 = keyframes`
  0% {
    bottom: -500px;
    left: 50%;
    opacity: 0;
  }
  70% {
    opacity: 0;
  }
  80% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    bottom: calc(100% + 500px);
    left: 50%;
    opacity: 0;
  }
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

const AirlineSelector: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [airlines, setAirlines] = useState<Airline[]>([]);
  const [selectedAirline, setSelectedAirline] = useState<AirlineCode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('🔄 AirlineSelector mounted');
    const fetchAirlines = async () => {
      try {
        setLoading(true);
        const data = await getAirlines();
        console.log('✅ Airlines loaded:', data);
        setAirlines(data);
      } catch (err) {
        setError('Failed to load airlines');
        console.error('❌ Error loading airlines:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAirlines();
  }, []);

  const handleAirlineSelect = (airlineCode: AirlineCode) => {
    console.log('🔹 Before select - selectedAirline:', selectedAirline);
    console.log('🔹 Airline selected:', airlineCode);
    setSelectedAirline(airlineCode);
    console.log('🔹 After setSelectedAirline - will update on next render');
  };

  const handleContinue = () => {
    console.log('📋 Continue clicked');
    console.log('📋 selectedAirline value:', selectedAirline);
    console.log('📋 typeof selectedAirline:', typeof selectedAirline);
    console.log('📋 !selectedAirline evaluates to:', !selectedAirline);
    
    if (!selectedAirline) {
      console.log('❌ No valid airline selected');
      setError('Please select an airline first');
      return;
    }
    
    console.log('✅ Valid selection found');
    console.log('📤 Dispatching startTrip with:', { airlineCode: selectedAirline, destinationTier: 'mid' });
    dispatch(startTrip({ airlineCode: selectedAirline, destinationTier: 'mid' }));
    
    console.log('🔀 Navigating to destination...');
    navigate('/destination', { state: { airlineCode: selectedAirline } });
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{
          background: 'linear-gradient(135deg, #E9D5FF 0%, #A855F7 50%, #7C3AED 100%)',
          flexDirection: 'column',
          gap: 3
        }}
      >
        <CircularProgress sx={{ color: 'white' }} size={70} thickness={5} />
        <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, letterSpacing: '-0.5px' }}>Loading Airlines...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #E9D5FF 0%, #A855F7 50%, #7C3AED 100%)',
        backgroundImage: `
          radial-gradient(circle at 15% 85%, rgba(233, 213, 255, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 85% 15%, rgba(124, 58, 237, 0.3) 0%, transparent 50%),
          linear-gradient(135deg, #E9D5FF 0%, #A855F7 50%, #7C3AED 100%)
        `,
        p: { xs: 2, sm: 3, md: 4 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '450px',
          height: '450px',
          top: '-500px',
          left: '-500px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 480'%3E%3Cg fill='%23001E62'%3E%3Cellipse cx='110' cy='240' rx='22' ry='170' fill='%23001E62'/%3E%3Cpath d='M105 100 L95 95 L85 93 L80 95 L85 97 L95 99 L105 105 Z' fill='%23001E62'/%3E%3Cpath d='M115 100 L125 95 L135 93 L140 95 L135 97 L125 99 L115 105 Z' fill='%23001E62'/%3E%3Cpath d='M88 190 L15 215 L10 220 L15 225 L25 228 L98 255 Z' fill='%23001E62'/%3E%3Cpath d='M132 190 L205 215 L210 220 L205 225 L195 228 L122 255 Z' fill='%23001E62'/%3E%3Cellipse cx='110' cy='220' rx='42' ry='95' fill='%230A2A5C' opacity='0.4'/%3E%3Cpath d='M95 395 L98 420 L102 440 L105 450 L108 455 L110 457 L112 455 L115 450 L118 440 L122 420 L125 395 Z' fill='%23001E62'/%3E%3Cpath d='M98 405 L75 420 L68 425 L66 430 L68 435 L75 438 L98 450 Z' fill='%23001E62'/%3E%3Cpath d='M122 405 L145 420 L152 425 L154 430 L152 435 L145 438 L122 450 Z' fill='%23001E62'/%3E%3Crect x='95' y='400' width='30' height='10' rx='3' fill='%23001E62'/%3E%3Cellipse cx='110' cy='110' rx='16' ry='38' fill='%231a3a6e' opacity='0.7'/%3E%3Cellipse cx='110' cy='120' rx='12' ry='28' fill='%23264a8c' opacity='0.5'/%3E%3Crect x='106' y='435' width='8' height='20' fill='%23001E62'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${flyDiag1} 18s linear infinite`,
          filter: 'drop-shadow(6px 12px 18px rgba(0,0,0,0.7))',
          transform: 'rotate(135deg)'
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '450px',
          height: '450px',
          bottom: '-500px',
          right: '-500px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 480'%3E%3Cg fill='%23001E62'%3E%3Cellipse cx='110' cy='240' rx='22' ry='170' fill='%23001E62'/%3E%3Cpath d='M105 100 L95 95 L85 93 L80 95 L85 97 L95 99 L105 105 Z' fill='%23001E62'/%3E%3Cpath d='M115 100 L125 95 L135 93 L140 95 L135 97 L125 99 L115 105 Z' fill='%23001E62'/%3E%3Cpath d='M88 190 L15 215 L10 220 L15 225 L25 228 L98 255 Z' fill='%23001E62'/%3E%3Cpath d='M132 190 L205 215 L210 220 L205 225 L195 228 L122 255 Z' fill='%23001E62'/%3E%3Cellipse cx='110' cy='220' rx='42' ry='95' fill='%230A2A5C' opacity='0.4'/%3E%3Cpath d='M95 395 L98 420 L102 440 L105 450 L108 455 L110 457 L112 455 L115 450 L118 440 L122 420 L125 395 Z' fill='%23001E62'/%3E%3Cpath d='M98 405 L75 420 L68 425 L66 430 L68 435 L75 438 L98 450 Z' fill='%23001E62'/%3E%3Cpath d='M122 405 L145 420 L152 425 L154 430 L152 435 L145 438 L122 450 Z' fill='%23001E62'/%3E%3Crect x='95' y='400' width='30' height='10' rx='3' fill='%23001E62'/%3E%3Cellipse cx='110' cy='110' rx='16' ry='38' fill='%231a3a6e' opacity='0.7'/%3E%3Cellipse cx='110' cy='120' rx='12' ry='28' fill='%23264a8c' opacity='0.5'/%3E%3Crect x='106' y='435' width='8' height='20' fill='%23001E62'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${flyDiag2} 18s linear infinite`,
          filter: 'drop-shadow(6px 12px 18px rgba(0,0,0,0.7))',
          transform: 'rotate(-45deg)'
        }
      }}
    >
      {/* Phase 2 Airplanes */}
      <Box
        sx={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          bottom: '-500px',
          left: '-500px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 480'%3E%3Cg fill='%23001E62'%3E%3Cellipse cx='110' cy='240' rx='22' ry='170' fill='%23001E62'/%3E%3Cpath d='M105 100 L95 95 L85 93 L80 95 L85 97 L95 99 L105 105 Z' fill='%23001E62'/%3E%3Cpath d='M115 100 L125 95 L135 93 L140 95 L135 97 L125 99 L115 105 Z' fill='%23001E62'/%3E%3Cpath d='M88 190 L15 215 L10 220 L15 225 L25 228 L98 255 Z' fill='%23001E62'/%3E%3Cpath d='M132 190 L205 215 L210 220 L205 225 L195 228 L122 255 Z' fill='%23001E62'/%3E%3Cellipse cx='110' cy='220' rx='42' ry='95' fill='%230A2A5C' opacity='0.4'/%3E%3Cpath d='M95 395 L98 420 L102 440 L105 450 L108 455 L110 457 L112 455 L115 450 L118 440 L122 420 L125 395 Z' fill='%23001E62'/%3E%3Cpath d='M98 405 L75 420 L68 425 L66 430 L68 435 L75 438 L98 450 Z' fill='%23001E62'/%3E%3Cpath d='M122 405 L145 420 L152 425 L154 430 L152 435 L145 438 L122 450 Z' fill='%23001E62'/%3E%3Crect x='95' y='400' width='30' height='10' rx='3' fill='%23001E62'/%3E%3Cellipse cx='110' cy='110' rx='16' ry='38' fill='%231a3a6e' opacity='0.7'/%3E%3Cellipse cx='110' cy='120' rx='12' ry='28' fill='%23264a8c' opacity='0.5'/%3E%3Crect x='106' y='435' width='8' height='20' fill='%23001E62'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${flyDiag3} 18s linear infinite`,
          filter: 'drop-shadow(6px 12px 18px rgba(0,0,0,0.7))',
          transform: 'rotate(45deg)'
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          top: '-500px',
          right: '-500px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 480'%3E%3Cg fill='%23001E62'%3E%3Cellipse cx='110' cy='240' rx='22' ry='170' fill='%23001E62'/%3E%3Cpath d='M105 100 L95 95 L85 93 L80 95 L85 97 L95 99 L105 105 Z' fill='%23001E62'/%3E%3Cpath d='M115 100 L125 95 L135 93 L140 95 L135 97 L125 99 L115 105 Z' fill='%23001E62'/%3E%3Cpath d='M88 190 L15 215 L10 220 L15 225 L25 228 L98 255 Z' fill='%23001E62'/%3E%3Cpath d='M132 190 L205 215 L210 220 L205 225 L195 228 L122 255 Z' fill='%23001E62'/%3E%3Cellipse cx='110' cy='220' rx='42' ry='95' fill='%230A2A5C' opacity='0.4'/%3E%3Cpath d='M95 395 L98 420 L102 440 L105 450 L108 455 L110 457 L112 455 L115 450 L118 440 L122 420 L125 395 Z' fill='%23001E62'/%3E%3Cpath d='M98 405 L75 420 L68 425 L66 430 L68 435 L75 438 L98 450 Z' fill='%23001E62'/%3E%3Cpath d='M122 405 L145 420 L152 425 L154 430 L152 435 L145 438 L122 450 Z' fill='%23001E62'/%3E%3Crect x='95' y='400' width='30' height='10' rx='3' fill='%23001E62'/%3E%3Cellipse cx='110' cy='110' rx='16' ry='38' fill='%231a3a6e' opacity='0.7'/%3E%3Cellipse cx='110' cy='120' rx='12' ry='28' fill='%23264a8c' opacity='0.5'/%3E%3Crect x='106' y='435' width='8' height='20' fill='%23001E62'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${flyDiag4} 18s linear infinite`,
          filter: 'drop-shadow(6px 12px 18px rgba(0,0,0,0.7))',
          transform: 'rotate(-135deg)'
        }}
      />
      {/* Phase 3 Airplanes */}
      <Box
        sx={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          top: '-500px',
          left: '50%',
          transform: 'translateX(-50%) rotate(180deg)',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 480'%3E%3Cg fill='%23001E62'%3E%3Cellipse cx='110' cy='240' rx='22' ry='170' fill='%23001E62'/%3E%3Cpath d='M105 100 L95 95 L85 93 L80 95 L85 97 L95 99 L105 105 Z' fill='%23001E62'/%3E%3Cpath d='M115 100 L125 95 L135 93 L140 95 L135 97 L125 99 L115 105 Z' fill='%23001E62'/%3E%3Cpath d='M88 190 L15 215 L10 220 L15 225 L25 228 L98 255 Z' fill='%23001E62'/%3E%3Cpath d='M132 190 L205 215 L210 220 L205 225 L195 228 L122 255 Z' fill='%23001E62'/%3E%3Cellipse cx='110' cy='220' rx='42' ry='95' fill='%230A2A5C' opacity='0.4'/%3E%3Cpath d='M95 395 L98 420 L102 440 L105 450 L108 455 L110 457 L112 455 L115 450 L118 440 L122 420 L125 395 Z' fill='%23001E62'/%3E%3Cpath d='M98 405 L75 420 L68 425 L66 430 L68 435 L75 438 L98 450 Z' fill='%23001E62'/%3E%3Cpath d='M122 405 L145 420 L152 425 L154 430 L152 435 L145 438 L122 450 Z' fill='%23001E62'/%3E%3Crect x='95' y='400' width='30' height='10' rx='3' fill='%23001E62'/%3E%3Cellipse cx='110' cy='110' rx='16' ry='38' fill='%231a3a6e' opacity='0.7'/%3E%3Cellipse cx='110' cy='120' rx='12' ry='28' fill='%23264a8c' opacity='0.5'/%3E%3Crect x='106' y='435' width='8' height='20' fill='%23001E62'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${flyVert1} 18s linear infinite`,
          filter: 'drop-shadow(6px 12px 18px rgba(0,0,0,0.7))'
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          bottom: '-500px',
          left: '50%',
          transform: 'translateX(-50%) rotate(0deg)',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 480'%3E%3Cg fill='%23001E62'%3E%3Cellipse cx='110' cy='240' rx='22' ry='170' fill='%23001E62'/%3E%3Cpath d='M105 100 L95 95 L85 93 L80 95 L85 97 L95 99 L105 105 Z' fill='%23001E62'/%3E%3Cpath d='M115 100 L125 95 L135 93 L140 95 L135 97 L125 99 L115 105 Z' fill='%23001E62'/%3E%3Cpath d='M88 190 L15 215 L10 220 L15 225 L25 228 L98 255 Z' fill='%23001E62'/%3E%3Cpath d='M132 190 L205 215 L210 220 L205 225 L195 228 L122 255 Z' fill='%23001E62'/%3E%3Cellipse cx='110' cy='220' rx='42' ry='95' fill='%230A2A5C' opacity='0.4'/%3E%3Cpath d='M95 395 L98 420 L102 440 L105 450 L108 455 L110 457 L112 455 L115 450 L118 440 L122 420 L125 395 Z' fill='%23001E62'/%3E%3Cpath d='M98 405 L75 420 L68 425 L66 430 L68 435 L75 438 L98 450 Z' fill='%23001E62'/%3E%3Cpath d='M122 405 L145 420 L152 425 L154 430 L152 435 L145 438 L122 450 Z' fill='%23001E62'/%3E%3Crect x='95' y='400' width='30' height='10' rx='3' fill='%23001E62'/%3E%3Cellipse cx='110' cy='110' rx='16' ry='38' fill='%231a3a6e' opacity='0.7'/%3E%3Cellipse cx='110' cy='120' rx='12' ry='28' fill='%23264a8c' opacity='0.5'/%3E%3Crect x='106' y='435' width='8' height='20' fill='%23001E62'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
          animation: `${flyVert2} 18s linear infinite`,
          filter: 'drop-shadow(6px 12px 18px rgba(0,0,0,0.7))'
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
            <FlightTakeoffIcon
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
              Choose Your Airline
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1.1rem',
              mb: 2
            }}
          >
            Select your airline to get accurate baggage fees and allowances
          </Typography>
          
          {/* Educational Info Box */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: 'rgba(168, 85, 247, 0.15)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              backdropFilter: 'blur(10px)',
              mb: 1
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.95)',
                fontSize: '0.9rem',
                lineHeight: 1.6,
                mb: 1
              }}
            >
              ℹ️ <strong>Important:</strong> Most airlines charge bag fees even if you're within weight limits!
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                display: 'block',
                fontSize: '0.85rem',
                lineHeight: 1.5
              }}
            >
              • <strong>Personal Item</strong> (purse, laptop bag): Always FREE on all airlines<br/>
              • <strong>Carry-On & Checked Bags:</strong> Usually cost extra (not included in ticket)<br/>
              • PackWise helps you decide what's worth packing vs. buying at destination
            </Typography>
          </Box>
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
              borderColor: 'rgba(255, 59, 48, 0.3)'
            }}
          >
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
        {airlines.map((airline, index) => (
          <Box
            key={airline.code}
            sx={{
              animation: `${staggerIn} 0.5s ease-out ${index * 0.1}s both`
            }}
          >
            <AirlineOption
              airline={airline}
              selected={selectedAirline === airline.code}
              onSelect={() => handleAirlineSelect(airline.code as AirlineCode)}
            />
          </Box>
        ))}
      </Box>

      <Button
        fullWidth
        size="large"
        variant="contained"
        onClick={handleContinue}
        disabled={!selectedAirline}
        sx={{
          background: selectedAirline
            ? 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)'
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
          boxShadow: selectedAirline ? '0 4px 20px rgba(168, 85, 247, 0.4)' : 'none',
          '&:hover': {
            transform: selectedAirline ? 'translateY(-2px)' : 'none',
            boxShadow: selectedAirline ? '0 8px 30px rgba(168, 85, 247, 0.5), 0 0 40px rgba(124, 58, 237, 0.3)' : 'none',
            background: selectedAirline ? 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)' : 'rgba(255, 255, 255, 0.3)'
          },
          '&:disabled': {
            color: 'rgba(255, 255, 255, 0.5)'
          }
        }}
      >
        Continue to Destination
      </Button>
      </Box>
    </Box>
  );
};

export default AirlineSelector;
