import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Item } from '@/models/types';
import { formatCurrency, formatWeight } from '@/services/weightTaxEngine';

interface QuickSelectProps {
  items: Item[];
  onSelectItem: (item: Item) => void;
  disabled?: boolean;
}

const QuickSelect: React.FC<QuickSelectProps> = ({ items, onSelectItem, disabled }) => {
  // Group items by category
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, Item[]>);

  const categoryEmojis: Record<string, string> = {
    toiletries: '🧴',
    clothing: '👕',
    electronics: '🔌',
    accessories: '🕶️',
    misc: '📦'
  };

  return (
    <Box>
      {Object.entries(groupedItems).map(([category, categoryItems]) => (
        <Box key={category} sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
            {categoryEmojis[category]} {category.charAt(0).toUpperCase() + category.slice(1)}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {categoryItems.map(item => (
              <Button
                key={item.id}
                variant="outlined"
                size="small"
                onClick={() => onSelectItem(item)}
                disabled={disabled}
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  flex: '1 0 calc(50% - 8px)',
                  minWidth: 150,
                  height: 'auto',
                  p: 1.5,
                  border: '1px solid #e0e0e0',
                  '&:hover': {
                    backgroundColor: 'primary.light',
                    borderColor: 'primary.main'
                  }
                }}
              >
                <Box sx={{ display: 'block', width: '100%' }}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, mb: 0.5 }}
                    noWrap
                  >
                    {item.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatWeight(item.avgWeightLbs)} • {formatCurrency(item.basePriceUsd)}
                  </Typography>
                </Box>
              </Button>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default QuickSelect;
