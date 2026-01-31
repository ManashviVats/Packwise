import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import AirlineSeatReclineExtraIcon from '@mui/icons-material/AirlineSeatReclineExtra';
import { AirlineCode } from '@/models/types';

const AIRLINE_BAGGAGE_RULES: Record<AirlineCode, {
  name: string;
  carryCost: number;
  carryOn: string;
  checked1: string;
  checked2: string;
  sizeLimit: string;
  weightLimit: string;
  overweightFee: string;
}> = {
  NK: {
    name: 'Spirit Airlines',
    carryCost: 2.50,
    carryOn: 'FREE (personal item only, 16×14×12 in)',
    checked1: '$35 (standard checked)',
    checked2: '$50 (2nd checked bag)',
    sizeLimit: '22×18×10 inches (checked)',
    weightLimit: 'No specific limit',
    overweightFee: '+$2.50/lb over 40 lbs'
  },
  F9: {
    name: 'Frontier Airlines',
    carryCost: 2.50,
    carryOn: 'FREE (personal item, 17×13×6 in)',
    checked1: '$30 (standard checked)',
    checked2: '$45 (2nd checked bag)',
    sizeLimit: '22×16×10 inches (checked)',
    weightLimit: 'No specific limit',
    overweightFee: '+$2.50/lb over 40 lbs'
  },
  WN: {
    name: 'Southwest Airlines',
    carryCost: 0,
    carryOn: 'FREE (2 bags, 24.25×10.25×16.5 in each)',
    checked1: 'FREE (1st)',
    checked2: 'FREE (2nd)',
    sizeLimit: '24.25×10.25×16.5 inches',
    weightLimit: 'No specific limit',
    overweightFee: 'N/A'
  },
  DL: {
    name: 'Delta Air Lines',
    carryCost: 0,
    carryOn: 'FREE (1 bag, 22×14×9 in)',
    checked1: '$35 (basic econ)',
    checked2: '$50 (basic econ)',
    sizeLimit: '62 inches (height+width+depth)',
    weightLimit: 'No specific limit',
    overweightFee: '+$100–$200 per oversized/overweight'
  },
  UA: {
    name: 'United Airlines',
    carryCost: 0,
    carryOn: 'FREE (1 bag, 22×14×9 in)',
    checked1: '$35 (economy)',
    checked2: '$50 (economy)',
    sizeLimit: '62 inches (height+width+depth)',
    weightLimit: 'No specific limit',
    overweightFee: '+$100–$200 per oversized/overweight'
  },
  // Map AA to UA as fallback if not in AirlineCode union
};

interface AirlineBaggageWidgetProps {
  airlineCode?: AirlineCode;
}

const AirlineBaggageWidget: React.FC<AirlineBaggageWidgetProps> = ({ airlineCode = 'NK' }) => {
  const rules = AIRLINE_BAGGAGE_RULES[airlineCode];

  return (
    <Card sx={{ mb: 3, borderLeft: '4px solid', borderColor: 'primary.main' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <AirlineSeatReclineExtraIcon sx={{ fontSize: 28, color: 'primary.main' }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              ✈️ {rules.name} Baggage Policy
            </Typography>
            <Typography variant="caption" color="text.secondary">
              This affects your carry costs in PackWise
            </Typography>
          </Box>
        </Box>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: 'action.hover' }}>
                <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Cost</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>✅ Carry-on</TableCell>
                <TableCell>{rules.carryOn}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>📤 1st Checked</TableCell>
                <TableCell>{rules.checked1}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>📤 2nd Checked</TableCell>
                <TableCell>{rules.checked2}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>📏 Size Limit</TableCell>
                <TableCell>{rules.sizeLimit}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>⚖️ Weight Limit</TableCell>
                <TableCell>{rules.weightLimit}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>⚠️ Overweight</TableCell>
                <TableCell>{rules.overweightFee}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="caption">
            💡 <strong>How PackWise calculates costs:</strong>
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {rules.carryCost === 0 
              ? "✅ Items under the free personal item limit cost $0 to carry. If you go over, you pay the carry-on fee ($35-$50). We compare carrying items vs. buying them at your destination."
              : `📦 This airline charges $${rules.carryCost}/lb for baggage. We calculate if it's cheaper to pay this fee or buy items at your destination instead.`
            }
          </Typography>
        </Alert>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
          📍 Policies accurate as of Jan 2026
        </Typography>
      </CardContent>
    </Card>
  );
};

export default AirlineBaggageWidget;
