import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import Player from 'lottie-react';

interface Props {
  src?: string; // path under public, e.g., /animations/travel.json
  height?: number;
  width?: number;
  loop?: boolean;
}

const LottieBanner: React.FC<Props> = ({ src = '/animations/travel.json', height = 220, width = 220, loop = true }) => {
  const [data, setData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error('Animation not found');
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Failed to load animation');
      }
    };
    load();
    return () => { cancelled = true; };
  }, [src]);

  if (error || !data) {
    // Fallback: subtle gradient orb
    return (
      <Box sx={{
        height,
        width,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 30%, rgba(102,126,234,0.45), rgba(118,75,162,0.25))',
        boxShadow: '0 10px 40px rgba(102,126,234,0.25)'
      }} />
    );
  }

  return (
    <Player
      autoplay
      loop={loop}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
      style={{ height, width }}
      animationData={data}
    />
  );
};

export default LottieBanner;
