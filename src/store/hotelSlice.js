import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../services/hotelApi';

export const fetchHotels = createAsyncThunk('hotels/fetchHotels', (params) => api.getHotels(params));

export const fetchHotel = createAsyncThunk('hotels/fetchHotel', (id) => api.getHotel(id));

export const saveHotel = createAsyncThunk('hotels/saveHotel', ({ id, values }) =>
  id ? api.updateHotel(id, values) : api.createHotel(values)
);

export const removeHotel = createAsyncThunk('hotels/removeHotel', async (id) => {
  await api.deleteHotel(id);
  return id;
});

const hotelSlice = createSlice({
  name: 'hotels',
  initialState: {
    list: [],
    total: 0,
    hotel: null,
    loading: false,
    error: '',
    message: '',
  },
  reducers: {
    clearMessage(state) {
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotels.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(fetchHotels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchHotel.pending, (state) => {
        state.hotel = null;
        state.error = '';
      })
      .addCase(fetchHotel.fulfilled, (state, action) => {
        state.hotel = action.payload;
      })
      .addCase(fetchHotel.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(saveHotel.fulfilled, (state, action) => {
        state.message = action.meta.arg.id ? 'Hotel updated successfully' : 'Hotel added successfully';
      })
      .addCase(removeHotel.fulfilled, (state) => {
        state.message = 'Hotel deleted successfully';
      });
  },
});

export const { clearMessage } = hotelSlice.actions;
export default hotelSlice.reducer;
