import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Room } from '../types';
import { mockRooms } from '../services/mockData';

interface RoomsState {
  rooms: Room[];
  filteredRooms: Room[];
  loading: boolean;
  error: string | null;
  sortBy: 'type' | 'price' | 'availability' | null;
  filterType: string | null;
  filterFeatures: string[];
}

const initialState: RoomsState = {
  rooms: [],
  filteredRooms: [],
  loading: false,
  error: null,
  sortBy: null,
  filterType: null,
  filterFeatures: []
};

export const fetchRooms = createAsyncThunk('rooms/fetchRooms', async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockRooms;
});

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    setSortBy: (state, action: PayloadAction<'type' | 'price' | 'availability' | null>) => {
      state.sortBy = action.payload;
      applyFiltersAndSort(state);
    },
    setFilterType: (state, action: PayloadAction<string | null>) => {
      state.filterType = action.payload;
      applyFiltersAndSort(state);
    },
    setFilterFeatures: (state, action: PayloadAction<string[]>) => {
      state.filterFeatures = action.payload;
      applyFiltersAndSort(state);
    },
    clearFilters: (state) => {
      state.sortBy = null;
      state.filterType = null;
      state.filterFeatures = [];
      state.filteredRooms = state.rooms;
    },
    updateRoomAvailability: (state, action: PayloadAction<{ roomId: string; isAvailable: boolean }>) => {
      const room = state.rooms.find(r => r.id === action.payload.roomId);
      if (room) {
        room.is_available = action.payload.isAvailable;
      }
      applyFiltersAndSort(state);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRooms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.loading = false;
        state.rooms = action.payload;
        state.filteredRooms = action.payload;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch rooms';
      });
  }
});

function applyFiltersAndSort(state: RoomsState) {
  let filtered = [...state.rooms];

  if (state.filterType) {
    filtered = filtered.filter(room => room.type === state.filterType);
  }

  if (state.filterFeatures.length > 0) {
    filtered = filtered.filter(room =>
      state.filterFeatures.every(feature => room.features.includes(feature))
    );
  }

  if (state.sortBy === 'type') {
    filtered.sort((a, b) => a.type.localeCompare(b.type));
  } else if (state.sortBy === 'price') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'availability') {
    filtered.sort((a, b) => Number(b.is_available) - Number(a.is_available));
  }

  state.filteredRooms = filtered;
}

export const { setSortBy, setFilterType, setFilterFeatures, clearFilters, updateRoomAvailability } = roomsSlice.actions;
export default roomsSlice.reducer;
