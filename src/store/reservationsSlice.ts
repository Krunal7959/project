import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Reservation } from '../types';
import { mockReservations, mockRooms } from '../services/mockData';

interface ReservationsState {
  reservations: Reservation[];
  loading: boolean;
  error: string | null;
}

const initialState: ReservationsState = {
  reservations: [],
  loading: false,
  error: null
};

export const fetchReservations = createAsyncThunk('reservations/fetchReservations', async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockReservations.map(res => ({
    ...res,
    room: mockRooms.find(room => room.id === res.room_id)
  }));
});

export const makeReservation = createAsyncThunk(
  'reservations/makeReservation',
  async (reservation: Omit<Reservation, 'id'>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newReservation: Reservation = {
      ...reservation,
      id: Date.now().toString(),
      room: mockRooms.find(room => room.id === reservation.room_id)
    };
    mockReservations.push(newReservation);
    return newReservation;
  }
);

export const updateReservation = createAsyncThunk(
  'reservations/updateReservation',
  async ({ id, updates }: { id: string; updates: Partial<Reservation> }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockReservations.findIndex(res => res.id === id);
    if (index !== -1) {
      mockReservations[index] = { ...mockReservations[index], ...updates };
      return {
        ...mockReservations[index],
        room: mockRooms.find(room => room.id === mockReservations[index].room_id)
      };
    }
    throw new Error('Reservation not found');
  }
);

export const cancelReservation = createAsyncThunk(
  'reservations/cancelReservation',
  async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockReservations.findIndex(res => res.id === id);
    if (index !== -1) {
      mockReservations.splice(index, 1);
      return id;
    }
    throw new Error('Reservation not found');
  }
);

const reservationsSlice = createSlice({
  name: 'reservations',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReservations.fulfilled, (state, action) => {
        state.loading = false;
        state.reservations = action.payload;
      })
      .addCase(fetchReservations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch reservations';
      })
      .addCase(makeReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(makeReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.reservations.push(action.payload);
      })
      .addCase(makeReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to make reservation';
      })
      .addCase(updateReservation.fulfilled, (state, action) => {
        const index = state.reservations.findIndex(res => res.id === action.payload.id);
        if (index !== -1) {
          state.reservations[index] = action.payload;
        }
      })
      .addCase(cancelReservation.fulfilled, (state, action) => {
        state.reservations = state.reservations.filter(res => res.id !== action.payload);
      });
  }
});

export default reservationsSlice.reducer;
