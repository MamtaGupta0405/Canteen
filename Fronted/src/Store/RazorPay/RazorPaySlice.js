
import { createSlice } from "@reduxjs/toolkit";

import {
  createRazorpayOrderThunk,
  verifyRazorpayPaymentThunk,
} from "./RazorPayApi.js";

const initialState = {
  order: null,
  booking: null,
  loading: false,
  error: null,
  success: false,
  message: "",
};

const RazorpaySlice = createSlice({
  name: "razorpay",

  initialState,

  reducers: {
    resetRazorpay: (state) => {
      state.order = null;
      state.booking = null;
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {

    // CREATE RAZORPAY ORDER
    builder
      .addCase(createRazorpayOrderThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createRazorpayOrderThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.order = action.payload;
        state.message = action.payload.message;
      })
      .addCase(createRazorpayOrderThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });

    // VERIFY RAZORPAY PAYMENT
    builder
      .addCase(verifyRazorpayPaymentThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(verifyRazorpayPaymentThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.booking = action.payload.booking;
        state.message = action.payload.message;
      })
      .addCase(verifyRazorpayPaymentThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { resetRazorpay } = RazorpaySlice.actions;

const RazorpayReducer = RazorpaySlice.reducer;

export default RazorpayReducer;
