import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// CREATE RAZORPAY ORDER
export const createRazorpayOrderThunk = createAsyncThunk(
  "razorpay/createOrder",
  async (productId = null, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/create-order",
        productId ? { productId } : {},
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to create Razorpay order",
      );
    }
  },
);

// VERIFY RAZORPAY PAYMENT
export const verifyRazorpayPaymentThunk = createAsyncThunk(
  "razorpay/verifyPayment",
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/verify-payment", paymentData);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Payment verification failed",
      );
    }
  },
);
