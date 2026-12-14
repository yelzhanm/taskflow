import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit';
import { notificationsApi } from '../api/notificationsApi';

export const fetchNotifications = createAsyncThunk('notifications/fetch', () => notificationsApi.getAll());
export const markAllRead = createAsyncThunk('notifications/markAllRead', () => notificationsApi.markAllRead());

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    /**
     * Adds a notification on the client side.
     * Other features never call this directly — the app layer (listeners.js)
     * dispatches it when something happens elsewhere (e.g. a task was created).
     */
    pushNotification: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ message, type = 'info' }) {
        return { payload: { id: nanoid(), message, type, read: false, createdAt: new Date().toISOString() } };
      },
    },
    dismissNotification(state, action) {
      state.items = state.items.filter((n) => n.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // keep notifications that were pushed locally before the load finished
        const local = state.items.filter((n) => typeof n.id === 'string');
        state.items = [...local, ...action.payload.reverse()];
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(markAllRead.fulfilled, (state) => {
        state.items.forEach((n) => (n.read = true));
      });
  },
});

export const { pushNotification, dismissNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;

export const selectNotifications = (state) => state.notifications;
export const selectUnreadCount = (state) => state.notifications.items.filter((n) => !n.read).length;
