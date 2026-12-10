import { createSlice } from "@reduxjs/toolkit";

import {
  addToCartThunk,
  getCartThunk,
  increaseCartQuantityThunk,
  decreaseCartQuantityThunk,
  removeFromCartThunk,
  clearCartThunk,
} from "./CartApi.js";

const initialState = {
  cart: [],
  totalAmount: 0,
  loading: false,
  error: null,
  success: false,
  message: "",
};

// Common Updated Cart Function
const updateCartState = (state, action) => {
  state.loading = false;
  state.success = true;
  state.error = null;

  state.cart = Array.isArray(action.payload.cart) ? action.payload.cart : [];

  state.totalAmount = action.payload.totalAmount || 0;
  state.message = action.payload.message || "";
};

const CardSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    resetCartState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {
    builder

      // Add To Cart
      .addCase(addToCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCartThunk.fulfilled, updateCartState)
      .addCase(addToCartThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Cart
      .addCase(getCartThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCartThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.cart = Array.isArray(action.payload.cart)
          ? action.payload.cart
          : [];

        state.totalAmount = action.payload.totalAmount || 0;
      })
      .addCase(getCartThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Increase Quantity
      .addCase(increaseCartQuantityThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(increaseCartQuantityThunk.fulfilled, updateCartState)
      .addCase(increaseCartQuantityThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Decrease Quantity
      .addCase(decreaseCartQuantityThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(decreaseCartQuantityThunk.fulfilled, updateCartState)
      .addCase(decreaseCartQuantityThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Remove Product
      .addCase(removeFromCartThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeFromCartThunk.fulfilled, updateCartState)
      .addCase(removeFromCartThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Clear Cart
      .addCase(clearCartThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(clearCartThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = [];
        state.totalAmount = 0;
        state.success = true;
        state.message = action.payload.message;
      })
      .addCase(clearCartThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetCartState } = CardSlice.actions;

export default CardSlice.reducer;
