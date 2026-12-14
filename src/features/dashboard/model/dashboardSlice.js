import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { analyticsApi } from '../api/analyticsApi';

export const fetchStats = createAsyncThunk('dashboard/fetchStats', () => analyticsApi.getStats());

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    stats: null,
    status: 'idle',
    error: null,
    lastUpdated: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        // Keep old stats visible while refreshing (no flicker after the first load)
        if (!state.stats) state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.stats = action.payload;
        state.lastUpdated = new Date().toLocaleTimeString();
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default dashboardSlice.reducer;
export const selectDashboard = (state) => state.dashboard;
