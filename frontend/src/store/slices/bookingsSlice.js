// HOTEL_BEACH/frontend/src/store/slice/bookingsSlice.js

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: [],
  loading: false,
  error: null,
};

const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    addBooking: (state, action) => {
      state.bookings.unshift(action.payload);
    },
    setBookings: (state, action) => {
      state.bookings = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    removeBooking: (state, action) => {
      state.bookings = state.bookings.filter((b) => b._id !== action.payload);
    },
    updateBooking: (state, action) => {
      const idx = state.bookings.findIndex((b) => b._id === action.payload._id);
      if (idx !== -1) state.bookings[idx] = { ...state.bookings[idx], ...action.payload };
    },
  },
});

export const {
  setBookings,
  setLoading,
  setError,
  removeBooking,
  addBooking,
  updateBooking,
} = bookingsSlice.actions;

export default bookingsSlice.reducer;
