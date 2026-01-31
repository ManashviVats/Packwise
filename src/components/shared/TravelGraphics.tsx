import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';

interface TravelGraphicsProps {
  variant: 'plane' | 'luggage' | 'passport' | 'globe' | 'wave' | 'cloud';
  size?: number;
  color?: string;
  sx?: SxProps<Theme>;
}

export const TravelGraphics: React.FC<TravelGraphicsProps> = ({ 
  variant, 
  size = 100, 
  color = '#1E88E5',
  sx 
}) => {
  const graphics = {
    plane: (
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="planeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#00BCD4', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {/* Plane body */}
        <path d="M 70 45 L 50 45 L 30 20 L 25 20 L 35 45 L 20 45 L 15 35 L 10 35 L 13 50 L 10 65 L 15 65 L 20 55 L 35 55 L 25 80 L 30 80 L 50 55 L 70 55 C 80 55 85 52 85 50 C 85 48 80 45 70 45 Z" 
              fill="url(#planeGradient)" 
              stroke="white" 
              strokeWidth="2"
        />
        {/* Windows */}
        <circle cx="45" cy="50" r="2" fill="white" opacity="0.8"/>
        <circle cx="52" cy="50" r="2" fill="white" opacity="0.8"/>
        <circle cx="59" cy="50" r="2" fill="white" opacity="0.8"/>
        {/* Contrail */}
        <path d="M 10 50 Q 5 50 0 50" stroke="white" strokeWidth="2" opacity="0.3" fill="none"/>
        <path d="M 10 48 Q 5 48 0 48" stroke="white" strokeWidth="1.5" opacity="0.2" fill="none"/>
        <path d="M 10 52 Q 5 52 0 52" stroke="white" strokeWidth="1.5" opacity="0.2" fill="none"/>
      </svg>
    ),
    luggage: (
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="luggageGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#0D47A1', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {/* Suitcase body */}
        <rect x="25" y="35" width="50" height="50" rx="5" fill="url(#luggageGradient)" stroke="white" strokeWidth="3"/>
        {/* Handle */}
        <path d="M 35 35 L 35 25 C 35 20 40 20 45 20 L 55 20 C 60 20 65 20 65 25 L 65 35" 
              fill="none" 
              stroke="url(#luggageGradient)" 
              strokeWidth="4"
              strokeLinecap="round"
        />
        {/* Details */}
        <rect x="30" y="45" width="40" height="2" fill="white" opacity="0.3"/>
        <rect x="30" y="55" width="40" height="2" fill="white" opacity="0.3"/>
        <rect x="30" y="65" width="40" height="2" fill="white" opacity="0.3"/>
        {/* Wheels */}
        <circle cx="35" cy="88" r="4" fill="white" stroke={color} strokeWidth="2"/>
        <circle cx="65" cy="88" r="4" fill="white" stroke={color} strokeWidth="2"/>
        {/* Lock */}
        <circle cx="50" cy="70" r="3" fill="white" opacity="0.9"/>
      </svg>
    ),
    passport: (
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="passportGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#0D47A1', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: color, stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {/* Passport cover */}
        <rect x="20" y="10" width="60" height="80" rx="3" fill="url(#passportGradient)" stroke="white" strokeWidth="3"/>
        {/* Globe emblem */}
        <circle cx="50" cy="35" r="12" fill="none" stroke="white" strokeWidth="2"/>
        <path d="M 38 35 Q 44 30 50 35 T 62 35" fill="none" stroke="white" strokeWidth="1.5"/>
        <path d="M 50 23 L 50 47" stroke="white" strokeWidth="1.5"/>
        <path d="M 38 35 L 62 35" stroke="white" strokeWidth="1.5"/>
        {/* Text lines */}
        <rect x="30" y="55" width="40" height="2" rx="1" fill="white" opacity="0.8"/>
        <rect x="30" y="62" width="35" height="2" rx="1" fill="white" opacity="0.6"/>
        <rect x="30" y="69" width="30" height="2" rx="1" fill="white" opacity="0.6"/>
        <rect x="30" y="76" width="25" height="2" rx="1" fill="white" opacity="0.5"/>
      </svg>
    ),
    globe: (
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#42A5F5', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: color, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#00BCD4', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {/* Globe circle */}
        <circle cx="50" cy="50" r="35" fill="url(#globeGradient)" stroke="white" strokeWidth="3"/>
        {/* Latitude lines */}
        <ellipse cx="50" cy="50" rx="35" ry="10" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5"/>
        <ellipse cx="50" cy="50" rx="35" ry="20" fill="none" stroke="white" strokeWidth="1.5" opacity="0.4"/>
        {/* Longitude lines */}
        <ellipse cx="50" cy="50" rx="10" ry="35" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5"/>
        <ellipse cx="50" cy="50" rx="20" ry="35" fill="none" stroke="white" strokeWidth="1.5" opacity="0.4"/>
        <line x1="50" y1="15" x2="50" y2="85" stroke="white" strokeWidth="1.5" opacity="0.5"/>
        {/* Continents (simplified) */}
        <path d="M 40 35 Q 45 30 50 32 L 55 30 Q 58 33 55 38 L 50 40 L 45 38 Z" fill="white" opacity="0.6"/>
        <path d="M 30 50 Q 35 48 40 50 L 42 55 Q 38 58 33 55 Z" fill="white" opacity="0.6"/>
        <path d="M 55 55 Q 60 52 65 55 L 68 60 Q 65 63 60 60 Z" fill="white" opacity="0.6"/>
      </svg>
    ),
    wave: (
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#42A5F5', stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: '#00BCD4', stopOpacity: 0.8 }} />
          </linearGradient>
        </defs>
        {/* Wave layers */}
        <path d="M 0 60 Q 25 50, 50 60 T 100 60 L 100 100 L 0 100 Z" fill="url(#waveGradient)" opacity="0.4"/>
        <path d="M 0 70 Q 25 60, 50 70 T 100 70 L 100 100 L 0 100 Z" fill="url(#waveGradient)" opacity="0.6"/>
        <path d="M 0 80 Q 25 70, 50 80 T 100 80 L 100 100 L 0 100 Z" fill="url(#waveGradient)" opacity="0.8"/>
      </svg>
    ),
    cloud: (
      <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'white', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: '#E1F5FE', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        {/* Cloud shape */}
        <ellipse cx="35" cy="50" rx="20" ry="15" fill="url(#cloudGradient)"/>
        <ellipse cx="50" cy="45" rx="18" ry="18" fill="url(#cloudGradient)"/>
        <ellipse cx="65" cy="50" rx="20" ry="15" fill="url(#cloudGradient)"/>
        <rect x="15" y="50" width="70" height="15" fill="url(#cloudGradient)"/>
      </svg>
    )
  };

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...sx }}>
      {graphics[variant]}
    </Box>
  );
};

// Animated floating graphics component
export const FloatingGraphic: React.FC<TravelGraphicsProps & { delay?: number }> = ({ 
  delay = 0, 
  ...props 
}) => {
  return (
    <Box
      sx={{
        animation: 'float 6s ease-in-out infinite',
        animationDelay: `${delay}s`,
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      }}
    >
      <TravelGraphics {...props} />
    </Box>
  );
};

export default TravelGraphics;
