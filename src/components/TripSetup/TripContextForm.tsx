import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Typography,
  Checkbox,
  FormGroup,
  FormControlLabel,
  TextField,
  Select,
  MenuItem,
  Box,
  Alert
} from '@mui/material';

interface TripContextProps {
  open: boolean;
  onClose: () => void;
  onSave: (context: TripContext) => void;
}

export interface TripContext {
  duration: number; // days
  season: 'winter' | 'spring' | 'summer' | 'fall';
  activities: string[];
  specialNeeds: string[];
}

const TripContextForm: React.FC<TripContextProps> = ({
  open,
  onClose,
  onSave
}) => {
  const [duration, setDuration] = React.useState(3);
  const [season, setSeason] = React.useState<TripContext['season']>('spring');
  const [activities, setActivities] = React.useState<string[]>([]);
  const [specialNeeds, setSpecialNeeds] = React.useState<string>('');

  const activityOptions = [
    { label: '🥾 Hiking', value: 'hiking' },
    { label: '🏖️ Beach', value: 'beach' },
    { label: '💼 Business', value: 'business' },
    { label: '🎭 City exploring', value: 'city' },
    { label: '❄️ Winter sports', value: 'winter_sports' },
    { label: '🍽️ Food tour', value: 'food' },
    { label: '👨‍👩‍👧 Family trip', value: 'family' },
    { label: '🏃 Active/sports', value: 'sports' }
  ];

  const handleActivityToggle = (value: string) => {
    setActivities(prev =>
      prev.includes(value) ? prev.filter(a => a !== value) : [...prev, value]
    );
  };

  const handleSave = () => {
    onSave({
      duration: parseInt(duration.toString()),
      season,
      activities,
      specialNeeds: specialNeeds ? [specialNeeds] : []
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        ℹ️ Tell Us About Your Trip
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={3}>
          <Alert severity="info">
            <Typography variant="body2">
              This helps us give smarter recommendations tailored to your actual trip, not just generic advice.
            </Typography>
          </Alert>

          {/* Duration */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              📅 How many days?
            </Typography>
            <TextField
              type="number"
              value={duration}
              onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
              inputProps={{ min: 1, max: 365 }}
              fullWidth
              variant="outlined"
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              🧠 Shorter trips = pack less. Longer trips = more clothing needed.
            </Typography>
          </Box>

          {/* Season */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              🌤️ What season?
            </Typography>
            <Select
              value={season}
              onChange={(e) => setSeason(e.target.value as TripContext['season'])}
              fullWidth
            >
              <MenuItem value="winter">❄️ Winter (cold, heavy clothes needed)</MenuItem>
              <MenuItem value="spring">🌸 Spring (mild, moderate clothes)</MenuItem>
              <MenuItem value="summer">☀️ Summer (hot, light clothes)</MenuItem>
              <MenuItem value="fall">🍂 Fall (cool, moderate clothes)</MenuItem>
            </Select>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              🧠 Affects clothing weight and what you can buy locally.
            </Typography>
          </Box>

          {/* Activities */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              🎯 What activities? (select all that apply)
            </Typography>
            <FormGroup>
              {activityOptions.map(option => (
                <FormControlLabel
                  key={option.value}
                  control={
                    <Checkbox
                      checked={activities.includes(option.value)}
                      onChange={() => handleActivityToggle(option.value)}
                    />
                  }
                  label={option.label}
                />
              ))}
            </FormGroup>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              🧠 Hiking trip? Pack hiking boots. Business trip? Bring dress shoes.
            </Typography>
          </Box>

          {/* Special Needs */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              ⚠️ Any special needs?
            </Typography>
            <TextField
              value={specialNeeds}
              onChange={(e) => setSpecialNeeds(e.target.value)}
              placeholder="e.g., medications, fragile items, mobility aids..."
              fullWidth
              multiline
              rows={2}
              variant="outlined"
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              🧠 These items always BRING regardless of cost (we won't recommend skipping them).
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Skip</Button>
        <Button onClick={handleSave} variant="contained">
          Save & Personalize
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TripContextForm;
