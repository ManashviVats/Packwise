import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Typography,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Box,
  Card,
  CardContent,
  Alert,
  Chip
} from '@mui/material';
import { TripItem } from '@/models/types';

interface PostTripFeedbackProps {
  open: boolean;
  onClose: () => void;
  tripItems: TripItem[];
}

interface ItemFeedback {
  itemId: number;
  helpful: 'yes' | 'no' | 'neutral';
  wasUsed: boolean;
  priceAccuracy: 'cheaper' | 'same' | 'expensive';
  notes: string;
}

const PostTripFeedback: React.FC<PostTripFeedbackProps> = ({
  open,
  onClose,
  tripItems
}) => {
  const [feedback, setFeedback] = React.useState<ItemFeedback[]>(
    tripItems.map(item => ({
      itemId: item.itemId,
      helpful: 'neutral',
      wasUsed: true,
      priceAccuracy: 'same',
      notes: ''
    }))
  );

  const [submitted, setSubmitted] = React.useState(false);

  const handleFeedbackChange = (
    itemId: number,
    field: keyof ItemFeedback,
    value: any
  ) => {
    setFeedback(prev =>
      prev.map(f => (f.itemId === itemId ? { ...f, [field]: value } : f))
    );
  };

  const handleSubmit = () => {
    // In a real app, send this to your backend
    console.log('Trip feedback submitted:', feedback);
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 2000);
  };

  if (submitted) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogContent sx={{ pt: 4, pb: 4, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            ✨ Thank You!
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Your feedback helps improve PackWise for the next 1000+ travelers.
          </Typography>
          <Typography variant="body2" color="success.main">
            ✓ 23 travelers have now contributed real data
          </Typography>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        📝 How Was Your Trip? (Optional)
      </DialogTitle>

      <DialogContent sx={{ pt: 2, maxHeight: '70vh', overflow: 'auto' }}>
        <Stack spacing={2}>
          <Alert severity="info">
            <Typography variant="body2">
              Your feedback doesn't change past recommendations, but it trains our AI for future travelers. Thank you!
            </Typography>
          </Alert>

          {feedback.map((item, idx) => {
            const tripItem = tripItems[idx];
            return (
              <Card key={tripItem.itemId || idx} variant="outlined">
                <CardContent>
                  <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {tripItem.itemName || 'Item #' + (tripItem.itemId || item.itemId)}
                      {tripItem.recommendation === 'SKIP' || tripItem.isSharp ? ' (SKIP: ' + (tripItem.itemName || 'Unknown') + ')' : ''}
                    </Typography>
                    <Chip
                      label={tripItem.recommendation}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Box>

                  <Stack spacing={2}>
                    {/* Was the recommendation helpful? */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Was the recommendation helpful?
                      </Typography>
                      <RadioGroup
                        row
                        value={item.helpful}
                        onChange={(e) => handleFeedbackChange(item.itemId, 'helpful', e.target.value)}
                      >
                        <FormControlLabel value="yes" control={<Radio />} label="👍 Yes, saved money" />
                        <FormControlLabel value="neutral" control={<Radio />} label="😐 Neutral" />
                        <FormControlLabel value="no" control={<Radio />} label="👎 No, was wrong" />
                      </RadioGroup>
                    </Box>

                    {/* Did you use it? */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Did you actually use this item?
                      </Typography>
                      <RadioGroup
                        row
                        value={item.wasUsed ? 'yes' : 'no'}
                        onChange={(e) => handleFeedbackChange(item.itemId, 'wasUsed', e.target.value === 'yes')}
                      >
                        <FormControlLabel value="yes" control={<Radio />} label="✓ Yes, used it" />
                        <FormControlLabel value="no" control={<Radio />} label="✗ No, didn't use it" />
                      </RadioGroup>
                    </Box>

                    {/* Price accuracy */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        How accurate was the price?
                      </Typography>
                      <RadioGroup
                        row
                        value={item.priceAccuracy}
                        onChange={(e) => handleFeedbackChange(item.itemId, 'priceAccuracy', e.target.value)}
                      >
                        <FormControlLabel value="cheaper" control={<Radio />} label="💰 Cheaper" />
                        <FormControlLabel value="same" control={<Radio />} label="≈ About right" />
                        <FormControlLabel value="expensive" control={<Radio />} label="📈 More expensive" />
                      </RadioGroup>
                    </Box>

                    {/* Notes */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        Any other notes? (optional)
                      </Typography>
                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        size="small"
                        placeholder="e.g., found it cheaper at Target, didn't see it in stores, used different brand..."
                        value={item.notes}
                        onChange={(e) => handleFeedbackChange(item.itemId, 'notes', e.target.value)}
                      />
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}

          <Alert severity="success">
            <Typography variant="body2">
              🎉 <strong>Fun fact:</strong> If you say an item was "wrong", we'll boost our confidence for similar products from other travelers' feedback. Science!
            </Typography>
          </Alert>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Skip</Button>
        <Button onClick={handleSubmit} variant="contained">
          Submit Feedback
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PostTripFeedback;
