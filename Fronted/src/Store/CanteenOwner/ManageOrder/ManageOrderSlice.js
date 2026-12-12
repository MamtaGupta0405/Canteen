import { createSlice } from "@reduxjs/toolkit";

import {
  getConfirmedBookingsThunk,
  completeBookingThunk,
  getBookingByTokenThunk,
} from "./ManageOrderApi.js";

const initialState = {
  bookings: [],
  totalBookings: 0,
  booking: null,

  loading: false,
  completing: false,
  tokenLoading: false,

  error: null,
  success: false,
  message: "",
};

const ManageOrderSlice = createSlice({
  name: "manageOrder",
  initialState,

  reducers: {
    resetManageOrderState: (state) => {
      state.error = null;
      state.success = false;
      state.message = "";
    },

    clearTokenBooking: (state) => {
      state.booking = null;
    },
  },

  extraReducers: (builder) => {
    // GET ALL CONFIRMED BOOKINGS
    builder
      .addCase(getConfirmedBookingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getConfirmedBookingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.bookings = action.payload.bookings || [];
        state.totalBookings = action.payload.totalBookings || 0;
        state.message = action.payload.message || "";
      })
      .addCase(getConfirmedBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // COMPLETE BOOKING
    builder
      .addCase(completeBookingThunk.pending, (state) => {
        state.completing = true;
        state.error = null;
      })
      .addCase(completeBookingThunk.fulfilled, (state, action) => {
        state.completing = false;
        state.success = true;
        state.message = action.payload.message || "";

        const completedId = action.payload.booking?._id;

        state.bookings = state.bookings.filter(
          (item) => item._id !== completedId,
        );

        state.totalBookings = state.bookings.length;
      })
      .addCase(completeBookingThunk.rejected, (state, action) => {
        state.completing = false;
        state.error = action.payload;
      });

    // GET BOOKING BY TOKEN
    builder
      .addCase(getBookingByTokenThunk.pending, (state) => {
        state.tokenLoading = true;
        state.error = null;
        state.booking = null;
      })
      .addCase(getBookingByTokenThunk.fulfilled, (state, action) => {
        state.tokenLoading = false;
        state.success = true;
        state.booking = action.payload.booking || null;
        state.message = action.payload.message || "";
      })
      .addCase(getBookingByTokenThunk.rejected, (state, action) => {
        state.tokenLoading = false;
        state.error = action.payload;
        state.booking = null;
      });
  },
});

export const { resetManageOrderState, clearTokenBooking } =
  ManageOrderSlice.actions;


const ManageOrderReducer=ManageOrderSlice.reducer;
export default ManageOrderReducer;
