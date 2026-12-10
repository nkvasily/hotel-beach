// HOTEL_BEACH/frontend/src/store/slice/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuth: !!localStorage.getItem('token'),
  isAdmin: false,
  loading: false, // для восстановления сессии
};

// Нормализация: бэк отдаёт где-то _id, где-то id
const normalizeUser = (u) => {
  if (!u) return null;
  return {
    id: u.id || u._id,
    login: u.login,
    role: u.role || 'user',
  };
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      const norm = normalizeUser(user);
      state.user = norm;
      state.token = token;
      state.isAuth = true;
      state.isAdmin = norm?.role === 'admin';
      if (token) localStorage.setItem('token', token);
    },
    restoreSession: (state, action) => {
      const norm = normalizeUser(action.payload);
      state.user = norm;
      state.isAuth = !!norm;
      state.isAdmin = norm?.role === 'admin';
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuth = false;
      state.isAdmin = false;
      localStorage.removeItem('token');
    },
  },
});

export const { setCredentials, restoreSession, setLoading, logout } =
  authSlice.actions;
export default authSlice.reducer;