import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../../axiosInstance";

// GET ALL CONFIRMED BOOKINGS
export const getConfirmedBookingsThunk = createAsyncThunk(
    "manageOrder/getConfirmedBookings",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/confirmed");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch bookings"
            );
        }
    }
);

// COMPLETE BOOKING
export const completeBookingThunk = createAsyncThunk(
    "manageOrder/completeBooking",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.put(
                `/complete/${id}`//string +koi value chahiye rahga tab use kartehai(fix and change)
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to complete booking"
            );
        }
    }
);

// GET BOOKING BY TOKEN
export const getBookingByTokenThunk = createAsyncThunk(
    "manageOrder/getBookingByToken",
    async (bookingToken, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(
                `/token/${bookingToken}`
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Invalid or expired booking token"
            );
        }
    }
);