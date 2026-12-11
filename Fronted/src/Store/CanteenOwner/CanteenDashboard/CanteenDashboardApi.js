
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../../axiosInstance";

// GET DAILY DASHBOARD STATS - LAST 24 HOURS
export const getDailyDashboardStatsThunk = createAsyncThunk(
    "dashboard/getDailyDashboardStats",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/daily");

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch daily dashboard stats"
            );
        }
    }
);


// GET MONTHLY DASHBOARD STATS - LAST 30 DAYS
export const getMonthlyDashboardStatsThunk = createAsyncThunk(
    "dashboard/getMonthlyDashboardStats",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/monthly");

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch monthly dashboard stats"
            );
        }
    }
);
