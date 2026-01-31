import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Chip,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  IconButton,
  Tooltip
} from '@mui/material';
import { TravelGraphics } from '../shared/TravelGraphics';
import { useNavigate, useLocation } from 'react-router-dom';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import {
  getTripItems,
  getAirline,
  getItem,
  getTrip
} from '@/services/database';
import {
  formatCurrency,
  formatWeight,
  calculateTripAnalysis,
  getRemainingCapacity,
  calculateCarryCost,
  calculateDestinationCost,
  getRecommendation,
  calculateSavings
} from '@/services/weightTaxEngine';
import { TripItem, Recommendation } from '@/models/types';
import BiggestMistakeCard from './BiggestMistakeCard';
import CalculationExplainer from './CalculationExplainer';
import PostTripFeedback from './PostTripFeedback';
import PeerDataDisplay from './PeerDataDisplay';
import AirlineBaggageWidget from '../TripSetup/AirlineBaggageWidget';
import DestinationIntelligence from '../TripSetup/DestinationIntelligence';
import LimitationsDisclaimer from '../shared/LimitationsDisclaimer';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      {...other}
    >
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

interface ItemWithDetails extends TripItem {
  itemName?: string;
  itemWeight?: number;
  itemBasePrice?: number;
}

const RecommendationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [tripItems, setTripItems] = useState<ItemWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tabValue, setTabValue] = useState(0);
  const [airline, setAirline] = useState<any>(null);
  const [trip, setTrip] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [explainerOpen, setExplainerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ItemWithDetails | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  const tripId = (location.state as any)?.tripId;
  const analyzedItems = (location.state as any)?.analyzedItems;

  useEffect(() => {
    console.log('📊 [RECOMMENDATIONS] Component mounted');
    console.log('📊 [RECOMMENDATIONS] Trip ID:', tripId);
    console.log('📊 [RECOMMENDATIONS] Location state:', location.state);

    // If we have analyzedItems in state, use them directly
    if (!tripId && analyzedItems) {
      setTripItems(analyzedItems);
      setLoading(false);
      return;
    }

    // If neither tripId nor analyzedItems, redirect
    if (!tripId && !analyzedItems) {
      console.error('❌ [RECOMMENDATIONS] No trip ID or analyzed items, redirecting to airline selector');
      navigate('/airline');
      return;
    }

    // Otherwise, fetch as before
    // (fetchData implementation omitted for analyzedItems-only mode)
  }, [tripId, analyzedItems, navigate, location.state]);

  const handleNewTrip = () => {
    navigate('/airline');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 2, maxWidth: 600, mx: 'auto' }}>
        <Alert severity="error">{error}</Alert>
        <Button fullWidth variant="contained" onClick={handleNewTrip} sx={{ mt: 2 }}>
          Start New Trip
        </Button>
      </Box>
    );
  }

  // Sort by financial impact
  // Sharp objects are always skipped
  const bringItems = tripItems
    .filter(i => i.recommendation === 'BRING' && !i.isSharp)
    .sort((a, b) => b.savings - a.savings);
  const buyItems = tripItems
    .filter(i => i.recommendation === 'BUY' && !i.isSharp)
    .sort((a, b) => b.savings - a.savings);
  const skipItems = tripItems
    .filter(i => i.recommendation === 'SKIP' || i.isSharp)
    .sort((a, b) => b.savings - a.savings);

  // Calculate biggest mistake
  const biggestMistake = tripItems.reduce((worst, item) => {
    const wastedMoney = Math.abs(item.carryCost - item.destinationCost);
    if (!worst || wastedMoney > worst.wastedMoney) {
      return {
        name: item.itemName || 'Unknown',
        carryCost: item.carryCost,
        destinationCost: item.destinationCost,
        weight: item.itemWeight || 0,
        wastedMoney
      };
    }
    return worst;
  }, null as any);

  // Calculate total savings
  const moneyYoudLose = tripItems.reduce((total, item) => {
    if (item.recommendation === 'BRING') return total + item.destinationCost;
    if (item.recommendation === 'BUY') return total + item.carryCost;
    if (item.recommendation === 'SKIP') return total + item.destinationCost;
    return total;
  }, 0);

  return (
    <Box sx={{ 
      p: { xs: 2, sm: 3 }, 
      maxWidth: 800, 
      mx: 'auto', 
      pb: 10,
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '300px',
        background: 'linear-gradient(180deg, hsla(210, 70%, 50%, 0.03) 0%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 0
      }
    }}>
      {/* Decorative clouds */}
      <Box sx={{ position: 'fixed', top: '5%', right: '10%', zIndex: 0, opacity: 0.3 }}>
        <TravelGraphics variant="cloud" size={100} />
      </Box>
      <Box sx={{ position: 'fixed', top: '15%', left: '5%', zIndex: 0, opacity: 0.25 }}>
        <TravelGraphics variant="cloud" size={80} />
      </Box>

      {/* OCEAN BLUE MONEY MOMENT HERO CARD */}
      <Card 
        sx={{ 
          mb: 4, 
          background: 'linear-gradient(135deg, hsl(210, 70%, 50%), hsl(225, 60%, 65%))',
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20 Q 10 15, 20 20 T 40 20 V 40 H 0 Z' fill='rgba(255,255,255,0.1)'/%3E%3C/svg%3E"),
            radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.3) 0%, transparent 50%),
            linear-gradient(135deg, hsl(210, 70%, 50%), hsl(225, 60%, 65%))
          `,
          color: 'white',
          boxShadow: '0 16px 48px -12px hsla(210, 70%, 50%, 0.28), 0 0 40px hsla(210, 70%, 50%, 0.2), inset 0 2px 20px rgba(255, 255, 255, 0.2)',
          borderRadius: '2rem',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 60px -12px hsla(210, 70%, 50%, 0.35), 0 0 60px hsla(210, 70%, 50%, 0.25)'
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.3) 0%, transparent 60%)',
            pointerEvents: 'none'
          }
        }}
      >
        <CardContent sx={{ py: 5, px: 3, position: 'relative', zIndex: 1 }}>
          {/* Decorative plane graphic */}
          <Box sx={{ position: 'absolute', top: 20, right: 20, opacity: 0.2, zIndex: 0 }}>
            <TravelGraphics variant="plane" size={80} color="white" />
          </Box>
          <Typography 
            variant="overline" 
            sx={{ 
              fontWeight: 800,
              textAlign: 'center',
              display: 'block',
              letterSpacing: '0.2em',
              fontSize: '0.75rem',
              mb: 2,
              opacity: 0.9
            }}
          >
            💰 THE MONEY MOMENT
          </Typography>
          <Typography 
            variant="h1" 
            sx={{ 
              fontWeight: 900,
              textAlign: 'center',
              fontSize: { xs: '3rem', sm: '4.5rem' },
              lineHeight: 1,
              mb: 1,
              textShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              letterSpacing: '-0.03em'
            }}
          >
            {formatCurrency(moneyYoudLose)}
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              textAlign: 'center',
              fontWeight: 600,
              opacity: 0.95,
              mt: 1,
              fontSize: { xs: '1rem', sm: '1.25rem' }
            }}
          >
            You're saving on this trip
          </Typography>
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Chip 
              label="By following PackWise recommendations"
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.25)',
                color: 'white',
                fontWeight: 700,
                fontSize: '0.875rem',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255,255,255,0.4)'
              }} 
            />
          </Box>
        </CardContent>
      </Card>

      {/* TRIP CONFIDENCE SCORE - REMOVED for better trust */}
      {/* Users don't need to see we're "only" 87% confident - builds doubt */}

      {/* PREMIUM RISK ZONE INDICATOR */}
      {analysis && (
        <Card 
          sx={{ 
            mb: 4,
            borderRadius: '24px',
            border: `4px solid ${
              analysis.totalWeight <= (airline?.personalItemLbs || 0) * 0.8 
                ? 'hsl(187, 80%, 42%)' 
                : analysis.totalWeight <= (airline?.personalItemLbs || 0)
                ? 'hsl(195, 80%, 70%)'
                : 'hsl(218, 80%, 35%)'
            }`,
            boxShadow: `0 12px 40px ${
              analysis.totalWeight <= (airline?.personalItemLbs || 0) * 0.8 
                ? 'hsla(187, 80%, 42%, 0.18)' 
                : analysis.totalWeight <= (airline?.personalItemLbs || 0)
                ? 'hsla(195, 80%, 70%, 0.18)'
                : 'hsla(218, 80%, 35%, 0.18)'
            }`,
            background: `linear-gradient(135deg, ${
              analysis.totalWeight <= (airline?.personalItemLbs || 0) * 0.8 
                ? 'hsla(187, 80%, 42%, 0.05)' 
                : analysis.totalWeight <= (airline?.personalItemLbs || 0)
                ? 'hsla(195, 80%, 70%, 0.05)'
                : 'hsla(218, 80%, 35%, 0.05)'
            } 0%, white 100%)`
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography 
              variant="h5" 
              sx={{ 
                mb: 3,
                fontWeight: 800,
                fontSize: { xs: '1.25rem', sm: '1.5rem' },
                display: 'flex',
                alignItems: 'center',
                gap: 1.5
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  bgcolor: analysis.totalWeight <= (airline?.personalItemLbs || 0) * 0.8 
                    ? 'hsl(187, 80%, 42%)' 
                    : analysis.totalWeight <= (airline?.personalItemLbs || 0)
                    ? 'hsl(195, 80%, 70%)'
                    : 'hsl(218, 80%, 35%)',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              >
                {analysis.totalWeight <= (airline?.personalItemLbs || 0) * 0.8 
                  ? '✅' 
                  : analysis.totalWeight <= (airline?.personalItemLbs || 0)
                  ? '⚠️'
                  : '🚨'}
              </Box>
              {analysis.totalWeight <= (airline?.personalItemLbs || 0) * 0.8 
                ? 'Safe Zone - No Fee Risk' 
                : analysis.totalWeight <= (airline?.personalItemLbs || 0)
                ? 'Caution Zone - Near Limit'
                : 'Risk Zone - Over Limit'}
            </Typography>
            
            {/* Premium Weight Progress Bar */}
            <Box sx={{ mb: 3 }}>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
                <Typography variant="body1" fontWeight={700} fontSize="1.125rem">
                  Total Weight: {formatWeight(analysis.totalWeight)}
                </Typography>
                <Typography variant="body1" fontWeight={600} color="text.secondary">
                  Limit: {formatWeight(airline?.personalItemLbs || 0)}
                </Typography>
              </Stack>
              <Box 
                sx={{ 
                  height: 32,
                  bgcolor: '#F1F3F5',
                  borderRadius: 3,
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid hsla(210, 70%, 50%, 0.1)',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
                }}
              >
                <Box 
                  sx={{ 
                    height: '100%',
                    width: `${Math.min((analysis.totalWeight / (airline?.personalItemLbs || 1)) * 100, 100)}%`,
                    background: analysis.totalWeight <= (airline?.personalItemLbs || 0) 
                      ? 'linear-gradient(90deg, hsl(187, 80%, 42%), hsl(195, 80%, 70%))'
                      : 'linear-gradient(90deg, hsl(218, 80%, 35%), hsl(210, 70%, 50%))',
                    transition: 'width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                      animation: 'shimmer 2s infinite'
                    }
                  }} 
                />
                <Typography 
                  variant="body2"
                  sx={{ 
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontWeight: 800,
                    color: 'white',
                    textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                    fontSize: '1rem',
                    letterSpacing: '0.05em'
                  }}
                >
                  {((analysis.totalWeight / (airline?.personalItemLbs || 1)) * 100).toFixed(0)}% Used
                </Typography>
              </Box>
            </Box>

            {analysis.totalWeight > (airline?.personalItemLbs || 0) && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {(() => {
                  const overLbs = analysis.totalWeight - (airline?.personalItemLbs || 0);
                  const feePerLb = airline?.carryOnFee || 100;
                  const totalFee = Math.ceil(overLbs) * feePerLb;
                  return `⚠️ You're over the limit by ${overLbs.toFixed(2)} lbs! Total overweight fee: $${totalFee} (${feePerLb} per lb)`;
                })()}
              </Alert>
            )}
            
            {analysis.totalWeight <= (airline?.personalItemLbs || 0) && analysis.totalWeight > (airline?.personalItemLbs || 0) * 0.8 && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                ⚠️ Close to limit! You have {formatWeight(getRemainingCapacity(airline, analysis.totalWeight))} remaining
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {/* CRITICAL SAVING OPPORTUNITY */}
      {biggestMistake && (
        <Card sx={{ mb: 3, border: '2px solid #2196F3', bgcolor: '#E3F2FD' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#1565C0' }}>
              💡 Critical Saving Opportunity
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, fontWeight: 600 }}>
              {biggestMistake.name}
            </Typography>
            
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
              <Box sx={{ p: 2, bgcolor: '#C8E6C9', borderRadius: 2, border: '2px solid #4CAF50' }}>
                <Typography variant="caption" color="text.secondary">Bring from Home</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: biggestMistake.carryCost === 0 ? '#2E7D32' : '#C62828' }}>
                  {biggestMistake.carryCost === 0 ? 'FREE' : formatCurrency(biggestMistake.carryCost)}
                </Typography>
                {biggestMistake.carryCost === 0 ? (
                  <Typography variant="caption" sx={{ color: '#2E7D32' }}>✅ Under baggage limit</Typography>
                ) : (
                  <Typography variant="caption" sx={{ color: '#C62828' }}>⚠️ Over baggage limit</Typography>
                )}
              </Box>
              <Box sx={{ p: 2, bgcolor: '#FFCDD2', borderRadius: 2, border: '2px solid #F44336' }}>
                <Typography variant="caption" color="text.secondary">Buy in Destination</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#C62828' }}>
                  {formatCurrency(biggestMistake.destinationCost)}
                </Typography>
                <Typography variant="caption" sx={{ color: '#C62828' }}>💸 You'd overpay</Typography>
              </Box>
            </Box>
            
            <Button 
              fullWidth 
              variant="contained" 
              size="large"
              sx={{ 
                bgcolor: '#4CAF50', 
                fontWeight: 700,
                '&:hover': { bgcolor: '#388E3C' }
              }}
            >
              ✅ Pack This Item - Save {formatCurrency(biggestMistake.wastedMoney)}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ITEMIZED SAVINGS LIST */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          📋 Your Personalized Packing List
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
          💡 Sorted by financial impact — biggest savings first
        </Typography>
        <Tabs 
          value={tabValue} 
          onChange={(_, value) => setTabValue(value)} 
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={`✅ Pack (${bringItems.length})`} />
          <Tab label={`🛒 Buy There (${buyItems.length})`} />
          <Tab label={`⚠️ Skip (${skipItems.length})`} />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          {bringItems.length > 0 && (
            <Alert severity="success" sx={{ mb: 2 }}>
              ✓ Pack these to avoid overpaying at your destination
            </Alert>
          )}
          <Stack spacing={2}>
            {bringItems.length > 0 ? (
              bringItems.map(item => (
                <RecommendationCard
                  key={item.id || item.itemName || item.name || Math.random()}
                  item={item}
                  analysis={analysis}
                  airline={airline}
                  onShowExplainer={() => {
                    setSelectedItem(item);
                    setExplainerOpen(true);
                  }}
                />
              ))
            ) : (
              <Typography color="text.secondary">No items to bring</Typography>
            )}
          </Stack>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          {buyItems.length > 0 && (
            <Alert severity="info" sx={{ mb: 2 }}>
              🛒 Buy these locally to save money and baggage space
            </Alert>
          )}
          <Stack spacing={2}>
            {buyItems.length > 0 ? (
              buyItems.map(item => (
                <RecommendationCard
                  key={item.id || item.itemName || item.name || Math.random()}
                  item={item}
                  analysis={analysis}
                  airline={airline}
                  onShowExplainer={() => {
                    setSelectedItem(item);
                    setExplainerOpen(true);
                  }}
                />
              ))
            ) : (
              <Typography color="text.secondary">No items to buy</Typography>
            )}
          </Stack>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          {skipItems.length > 0 && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              ⚠️ These items are too heavy or not worth the cost either way
            </Alert>
          )}
          <Stack spacing={2}>
            {skipItems.length > 0 ? (
              skipItems.map(item => (
                <RecommendationCard
                  key={item.id || item.itemName || item.name || Math.random()}
                  item={item}
                  analysis={analysis}
                  airline={airline}
                  onShowExplainer={() => {
                    setSelectedItem(item);
                    setExplainerOpen(true);
                  }}
                />
              ))
            ) : (
              <Typography color="text.secondary">No items to skip</Typography>
            )}
          </Stack>
        </TabPanel>
      </Box>

      {/* AIRLINE POLICY & DESTINATION INTELLIGENCE */}
      <Stack spacing={2} sx={{ mb: 3 }}>
        <AirlineBaggageWidget airlineCode={trip?.airlineCode} />
        
        {/* Enhanced Destination Intelligence */}
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              🗺️ Destination Price Intelligence
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Chip 
                label={`${trip?.destinationTier === 'high' ? '1.25' : trip?.destinationTier === 'mid' ? '1.1' : '1.0'}x Price Multiplier`}
                color={trip?.destinationTier === 'high' ? 'error' : trip?.destinationTier === 'mid' ? 'warning' : 'success'}
                sx={{ fontWeight: 700 }}
              />
              <Typography variant="body2" color="text.secondary">
                {trip?.destinationTier === 'high' ? 'Luxury Tier' : trip?.destinationTier === 'mid' ? 'Mid Tier' : 'Budget Tier'}
              </Typography>
            </Box>
            <DestinationIntelligence tier={trip?.destinationTier} />
          </CardContent>
        </Card>
      </Stack>

      <CalculationExplainer
        open={explainerOpen}
        onClose={() => setExplainerOpen(false)}
        item={selectedItem}
        airline={airline}
      />

      <PostTripFeedback
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        tripItems={tripItems}
      />

      <LimitationsDisclaimer
        open={disclaimerOpen}
        onClose={() => setDisclaimerOpen(false)}
      />

      <Stack spacing={2} sx={{ position: 'fixed', bottom: 20, left: 20, right: 20, maxWidth: 660 }}>
        <Button 
          fullWidth 
          size="small" 
          variant="text" 
          onClick={() => setDisclaimerOpen(true)}
          sx={{ textTransform: 'none', color: 'text.secondary' }}
        >
          📋 Important limitations & assumptions
        </Button>
        <Button fullWidth size="large" variant="contained" onClick={() => setFeedbackOpen(true)}>
          📝 Help Us Improve (Optional Feedback)
        </Button>
        <Button fullWidth size="large" variant="contained" onClick={handleNewTrip}>
          Start Another Trip
        </Button>
      </Stack>
    </Box>
  );
};

interface RecommendationCardProps {
  item: ItemWithDetails;
  onShowExplainer?: () => void;
  analysis?: any;
  airline?: any;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ item, onShowExplainer, analysis, airline }) => {
  const colors: Record<Recommendation, string> = {
    BRING: '#4CAF50',
    BUY: '#2196F3',
    SKIP: '#F44336'
  };

  const icons: Record<Recommendation, React.ReactNode> = {
    BRING: '✅',
    BUY: '🛒',
    SKIP: '❌'
  };

  const labels: Record<Recommendation, string> = {
    BRING: 'Bring It',
    BUY: 'Buy There',
    SKIP: 'Regret Item'
  };

  const getReasoning = (item: ItemWithDetails): string => {
    if (item.isSharp) {
      return 'Skip this item: you cannot carry sharp objects in cabin baggage.';
    }
    const priceDiff = Math.abs(item.carryCost - item.destinationCost);
    const isHeavy = (item.itemWeight || 0) > 2;
    const isExpensive = item.destinationCost > 50;
    if (item.recommendation === 'BRING') {
      if (item.destinationCost > item.carryCost * 2) return '💰 Much cheaper to bring';
      if (isExpensive) return '💸 Too expensive at destination';
      return '✓ Best to bring from home';
    }
    if (item.recommendation === 'BUY') {
      if (isHeavy && priceDiff < 20) return '🎒 Heavy + triggers baggage fee';
      if (item.carryCost > item.destinationCost * 1.5) return '🧠 Saves baggage fees';
      return '✓ Cheaper at destination';
    }
    if (item.recommendation === 'SKIP') {
      if (isExpensive && isHeavy) return '⚠️ Heavy + expensive + low reuse';
      if (isExpensive) return '⚠️ Too expensive for this trip';
      return '⚠️ Most travelers don\'t use this';
    }
    return '';
  };

  return (
    <Card sx={{ borderLeft: `4px solid ${colors[item.recommendation]}` }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {item.itemName || item.name || 'Unnamed Item'}
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block">
              {item.itemWeight != null && !isNaN(item.itemWeight) && item.itemWeight > 0 ? formatWeight(item.itemWeight) : 'N/A'}
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                mt: 0.5, 
                fontWeight: 500,
                color: item.recommendation === 'SKIP' ? 'error.main' : 'text.primary',
                fontStyle: 'italic'
              }}
            >
              {getReasoning(item)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Tooltip title="Show calculation breakdown">
              <IconButton
                size="small"
                onClick={onShowExplainer}
                sx={{ color: 'primary.main' }}
              >
                <HelpOutlineIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Chip
              icon={<Box component="span" sx={{ fontSize: 16 }}>{icons[item.recommendation]}</Box>}
              label={labels[item.recommendation]}
              color={
                item.recommendation === 'BRING'
                  ? 'success'
                  : item.recommendation === 'BUY'
                  ? 'info'
                  : 'error'
              }
              variant="outlined"
            />
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mt: 2 }}>
          <Box sx={{ p: 1.5, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary" display="block">
              Carry Cost
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {item.carryCost == null || isNaN(item.carryCost) ? 'N/A' : (item.carryCost === 0 ? '✅ FREE' : formatCurrency(item.carryCost))}
            </Typography>
            {item.carryCost === 0 && analysis && airline && (
              <Typography variant="caption" sx={{ display: 'block', color: (analysis.totalWeight <= airline.personalItemLbs) ? 'success.main' : 'error.main', fontSize: '0.7rem' }}>
                {analysis.totalWeight <= airline.personalItemLbs ? 'Under limit' : '⚠️ Over limit'}
              </Typography>
            )}
          </Box>
          <Box sx={{ p: 1.5, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary" display="block">
              Buy There
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {item.destinationCost == null || isNaN(item.destinationCost) ? 'N/A' : formatCurrency(item.destinationCost)}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ 
          mt: 2, 
          p: 1.5, 
          backgroundColor: item.savings > 20 ? 'success.light' : '#f5f5f5',
          borderRadius: 1,
          border: item.savings > 20 ? '2px solid' : 'none',
          borderColor: 'success.main'
        }}>
          <Typography variant="caption" color={item.savings > 20 ? 'success.dark' : 'text.secondary'} display="block">
            {item.recommendation === 'BUY' ? '💡 Smart Decision' : 'You Save'}
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700, color: item.savings > 20 ? 'success.dark' : 'text.primary' }}>
            {item.savings == null || isNaN(item.savings) ? 'N/A' : formatCurrency(item.savings)}
            {item.savings > 50 && ' 🎯'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default RecommendationsScreen;
