
import { createSlice } from "@reduxjs/toolkit";

import {
  getMyBookingsThunk,
  getBookingByTokenThunk,
} from "./BookingApi";

const initialState = {
  bookings: [],
  booking: null,
  loading: false,
  error: null,
  success: false,
  message: "",
};

const BookingSlice = createSlice({
  name: "booking",

  initialState,

  reducers: {
    resetBooking: (state) => {
      state.booking = null;
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {

    // GET MY BOOKINGS
    builder
      .addCase(getMyBookingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyBookingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.bookings = action.payload.bookings;
      })
      .addCase(getMyBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });

    // GET BOOKING BY TOKEN
    builder
      .addCase(getBookingByTokenThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.booking = null;
      })
      .addCase(getBookingByTokenThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.booking = action.payload.booking;
      })
      .addCase(getBookingByTokenThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { resetBooking } = BookingSlice.actions;

const BookingReducer = BookingSlice.reducer;

export default BookingReducer;
