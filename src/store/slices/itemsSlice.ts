import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TripItem } from '@/models/types';

const initialState = {
  items: [] as TripItem[]
};

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<TripItem[]>) => {
      state.items = action.payload;
    }
  }
});

export const { setItems } = itemsSlice.actions;
export default itemsSlice.reducer;
