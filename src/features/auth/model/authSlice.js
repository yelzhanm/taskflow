import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';

const TOKEN_KEY = 'taskflow-token';

// ---- Async actions (thunks): business logic that talks to the API ----
export const login = createAsyncThunk('auth/login', async ({ email, password }) => {
  const result = await authApi.login(email, password);
  localStorage.setItem(TOKEN_KEY, result.token);
  return result;
});

export const restoreSession = createAsyncThunk('auth/restoreSession', async () => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  const user = await authApi.getMe(token);
  return { token, user };
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async (changes, { getState }) =>
  authApi.updateProfile(getState().auth.user.id, changes)
);

// ---- State + reducers: the only place where auth state changes ----
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
    sessionChecked: false,
  },
  reducers: {
    logout(state) {
      localStorage.removeItem(TOKEN_KEY);
      state.user = null;
      state.token = null;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.sessionChecked = true;
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        }
      })
      .addCase(restoreSession.rejected, (state) => {
        state.sessionChecked = true;
        localStorage.removeItem(TOKEN_KEY);
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

// ---- Selectors: how other code reads auth state ----
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => Boolean(state.auth.token);
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
export const selectSessionChecked = (state) => state.auth.sessionChecked;
