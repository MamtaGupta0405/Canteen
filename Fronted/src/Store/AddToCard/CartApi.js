import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// Add To Cart
export const addToCartThunk = createAsyncThunk(
  "cart/add",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/addToCart/add/${productId}`);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Add to cart failed",
      );
    }
  },
);

// Get All Cart Products
export const getCartThunk = createAsyncThunk(
  "cart/all",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/addToCart/all");

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get cart",
      );
    }
  },
);

// Increase Quantity
export const increaseCartQuantityThunk = createAsyncThunk(
  "cart/increase",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/addToCart/increase/${id}`);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Quantity increase failed",
      );
    }
  },
);

// Decrease Quantity
export const decreaseCartQuantityThunk = createAsyncThunk(
  "cart/decrease",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/addToCart/decrease/${id}`);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Quantity decrease failed",
      );
    }
  },
);

// Remove Product From Cart
export const removeFromCartThunk = createAsyncThunk(
  "cart/remove",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/addToCart/remove/${id}`);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Remove product failed",
      );
    }
  },
);

// Clear Cart
export const clearCartThunk = createAsyncThunk(
  "cart/clear",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete("/addToCart/clear");

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Clear cart failed",
      );
    }
  },
);
