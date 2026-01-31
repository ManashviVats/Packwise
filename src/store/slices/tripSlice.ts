import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AirlineCode, DestinationTier } from '@/models/types';

interface Trip {
  id?: string;
  airlineCode: AirlineCode;
  destinationTier: DestinationTier;
  departureDate?: string;
  returnDate?: string;
  numberOfTravelers?: number;
}

interface StartTripPayload {
  airlineCode: AirlineCode;
  destinationTier: DestinationTier;
}

const initialState = {
  currentTrip: null as Trip | null
};

const tripSlice = createSlice({
  name: 'trip',
  initialState,
  reducers: {
    startTrip: (state, action: PayloadAction<StartTripPayload>) => {
      state.currentTrip = {
        airlineCode: action.payload.airlineCode,
        destinationTier: action.payload.destinationTier
      };
    },
    setTrip: (state, action: PayloadAction<Trip>) => {
      state.currentTrip = action.payload;
    }
  }
});

export const { startTrip, setTrip } = tripSlice.actions;
export default tripSlice.reducer;
