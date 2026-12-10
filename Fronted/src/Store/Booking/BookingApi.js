
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// GET MY BOOKINGS
export const getMyBookingsThunk = createAsyncThunk(
  "booking/getMyBookings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        "/my-bookings"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        "Unable to fetch bookings"
      );
    }
  }
);

// GET BOOKING BY TOKEN
export const getBookingByTokenThunk = createAsyncThunk(
  "booking/getBookingByToken",
  async (token, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/token/${token}`
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        "Unable to find booking"
      );
    }
  }
);
