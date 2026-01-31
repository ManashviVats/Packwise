

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, Stack, Typography, Button, List, ListItem, ListItemButton, ListItemText, TextField, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import VoiceInput from './VoiceInput';
import CustomItemForm from './CustomItemForm';
import PhotoUpload from './PhotoUpload';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { getAirline } from '@/services/database';
import { analyzeItem } from '@/services/weightTaxEngineV2';

const MAX_ITEMS_PER_TRIP = 20;

const ItemInputScreen: React.FC = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [tripItems, setTripItems] = useState<any[]>([]);

  const handleAddItem = (item: any) => setTripItems([...tripItems, item]);
  const handleRemoveItem = (index: number) => setTripItems(tripItems.filter((_, i) => i !== index));
  const handleAddCustomItem = (item: any) => handleAddItem(item);
  const handleVoiceItemDetected = (itemName: string) => {
    handleAddItem({
      id: Date.now(),
      name: itemName,
      category: 'misc',
      avgWeightLbs: 1,
      basePriceUsd: 10
    });
  };
  const handleCreateFromSearch = () => {
    if (!searchQuery.trim()) return;
    handleAddItem({
      id: Date.now(),
      name: searchQuery.trim(),
      category: 'misc',
      avgWeightLbs: 1,
      basePriceUsd: 10
    });
    setSearchQuery('');
  };

  // Get current trip info from Redux
  const currentTrip = useSelector((state: RootState) => state.trip.currentTrip);

  const handleGetRecommendations = async () => {
    if (tripItems.length === 0) return;
    if (!currentTrip) {
      alert('Trip context missing. Please select airline and destination tier.');
      return;
    }
    // Fetch airline data from DB
    const airline = await getAirline(currentTrip.airlineCode);
    if (!airline) {
      alert('Airline data not found.');
      return;
    }
    // Map each item to a full TripItem using analyzeItem
    // Use a dummy tripId (e.g., 1) since tripId is not yet persisted
    const analyzedItems = tripItems.map((item: any) =>
      analyzeItem(item, airline, currentTrip.destinationTier, 1)
    );
    navigate('/recommendations', { state: { analyzedItems } });
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 2 }}>
      <CardContent>
        <Stack spacing={3}>
          <Box display="flex" flexDirection="column" gap={2}>
            <Button
              variant="contained"
              color={tabValue === 0 ? 'primary' : 'inherit'}
              size="large"
              fullWidth
              sx={{ fontWeight: 700, fontSize: '1.1rem', py: 2 }}
              onClick={() => setTabValue(0)}
              startIcon={<span role="img" aria-label="voice">🎤</span>}
            >
              Voice Input
            </Button>
            <Button
              variant="contained"
              color={tabValue === 1 ? 'primary' : 'inherit'}
              size="large"
              fullWidth
              sx={{ fontWeight: 700, fontSize: '1.1rem', py: 2 }}
              onClick={() => setTabValue(1)}
              startIcon={<span role="img" aria-label="manual">✍️</span>}
            >
              Add Any Product
            </Button>
            <Button
              variant="contained"
              color={tabValue === 2 ? 'primary' : 'inherit'}
              size="large"
              fullWidth
              sx={{ fontWeight: 700, fontSize: '1.1rem', py: 2 }}
              onClick={() => setTabValue(2)}
              startIcon={<span role="img" aria-label="search">🔍</span>}
            >
              Search Library
            </Button>
            <Button
              variant="contained"
              color={tabValue === 3 ? 'primary' : 'inherit'}
              size="large"
              fullWidth
              sx={{ fontWeight: 700, fontSize: '1.1rem', py: 2 }}
              onClick={() => setTabValue(3)}
              startIcon={<span role="img" aria-label="photo">📷</span>}
            >
              Photo Upload
            </Button>
          </Box>
          {/* Show the selected input below the buttons */}
          {tabValue === 0 && (
            <Card sx={{ mt: 2, p: 2 }}>
              <VoiceInput
                onItemDetected={handleVoiceItemDetected}
                disabled={tripItems.length >= MAX_ITEMS_PER_TRIP}
              />
            </Card>
          )}
          {tabValue === 1 && (
            <Card sx={{ mt: 2, p: 2 }}>
              <CustomItemForm
                onAddItem={handleAddCustomItem}
                disabled={tripItems.length >= MAX_ITEMS_PER_TRIP}
              />
            </Card>
          )}
          {tabValue === 2 && (
            <Card sx={{ mt: 2, p: 2 }}>
              <TextField
                fullWidth
                placeholder="Search for items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)'
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.5)'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.7)'
                    }
                  },
                  '& .MuiOutlinedInput-input::placeholder': {
                    color: 'rgba(255, 255, 255, 0.5)',
                    opacity: 1
                  }
                }}
              />
              <List sx={{ p: 0 }}>
                {searchResults.length > 0 ? (
                  searchResults.map((item, idx) => (
                    <ListItem
                      key={item.id}
                      disablePadding
                      sx={{
                        mb: 1,
                        animation: `fadeIn 0.3s ease-out ${idx * 0.05}s both`
                      }}
                    >
                      <Card>
                        <ListItemButton
                          onClick={() => handleAddItem(item)}
                          disabled={tripItems.length >= MAX_ITEMS_PER_TRIP}
                        >
                          <ListItemText
                            primary={item.name}
                            secondary={`${item.category || 'misc'} • ${item.avgWeightLbs || 1} lbs • $${item.basePriceUsd || 10}`}
                          />
                        </ListItemButton>
                      </Card>
                    </ListItem>
                  ))
                ) : searchQuery.trim() ? (
                  <Card sx={{ p: 2 }}>
                    <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                      "{searchQuery}" not in our library
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={handleCreateFromSearch}
                      startIcon={<AddIcon />}
                      fullWidth
                    >
                      Create "{searchQuery}" Product
                    </Button>
                  </Card>
                ) : (
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', textAlign: 'center', py: 3 }}>
                    Start typing to search
                  </Typography>
                )}
              </List>
            </Card>
          )}
          {tabValue === 3 && (
            <Card sx={{ mt: 2, p: 2 }}>
              <PhotoUpload
                onItemDetected={handleAddItem}
                onOpenManualSearch={(_category) => {}}
                disabled={tripItems.length >= MAX_ITEMS_PER_TRIP}
              />
            </Card>
          )}

          {/* Selected Items Card */}
          {tripItems.length > 0 && (
            <Card sx={{ mb: 3, background: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.25)', color: 'white' }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  ✓ Selected Items ({tripItems.length})
                </Typography>
                <Stack spacing={1}>
                  {tripItems.map((item, index) => (
                    <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: 1.5 }}>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'white' }}>{item.name}</Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          {item.avgWeightLbs} lbs • ${item.basePriceUsd}
                        </Typography>
                      </Box>
                      <Button size="small" startIcon={<DeleteIcon />} onClick={() => handleRemoveItem(index)} sx={{ color: 'rgba(255, 107, 107, 1)', textTransform: 'none', fontWeight: 600 }}>
                        Remove
                      </Button>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          )}

          {/* Get Recommendations Button */}
          <Button
            fullWidth
            size="large"
            variant="contained"
            color="success"
            sx={{ fontWeight: 700, fontSize: '1.1rem', py: 2, mt: 2 }}
            disabled={tripItems.length === 0}
            onClick={handleGetRecommendations}
          >
            Get Recommendations
          </Button>
        </Stack>
      </CardContent>
    </Box>
  );
};

export default ItemInputScreen;
