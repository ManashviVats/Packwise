import { configureStore } from '@reduxjs/toolkit';
import tripReducer from './slices/tripSlice';
import itemsReducer from './slices/itemsSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    trip: tripReducer,
    items: itemsReducer,
    settings: settingsReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
