import React from 'react';
import { Box } from '@mui/material';

interface PackWiseLogoProps {
  size?: number;
  animate?: boolean;
}

const PackWiseLogo: React.FC<PackWiseLogoProps> = ({ size = 40, animate = false }) => {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: animate ? 'pulse 2s ease-in-out infinite' : 'none',
        '@keyframes pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' }
        }
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="packwiseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#1D5893', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#28A745', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        
        {/* The Confidence Loop - Continuous line from suitcase handle to checkmark */}
        <path
          d="M 30,25 
             C 30,15 35,10 45,10 
             L 55,10 
             C 65,10 70,15 70,25
             L 70,35
             C 85,35 85,50 85,50
             C 85,65 75,75 65,75
             L 60,75
             L 55,85
             L 45,70
             L 30,55
             C 20,45 15,35 15,35
             C 15,35 15,25 30,25
             Z"
          stroke="url(#packwiseGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Suitcase handle detail */}
        <rect
          x="42"
          y="20"
          width="16"
          height="4"
          rx="2"
          fill="url(#packwiseGradient)"
        />
        
        {/* Checkmark emphasis at the end */}
        <circle
          cx="45"
          cy="70"
          r="3"
          fill="#28A745"
        />
      </svg>
    </Box>
  );
};

export default PackWiseLogo;
