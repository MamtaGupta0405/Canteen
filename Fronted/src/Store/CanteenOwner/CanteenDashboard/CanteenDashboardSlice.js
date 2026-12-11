
import { createSlice } from "@reduxjs/toolkit";

import {
    getDailyDashboardStatsThunk,
    getMonthlyDashboardStatsThunk
} from "./CanteenDashboardApi";

const initialState = {
    dailyStats: [],
    monthlyStats: [],

    dailyLoading: false,
    monthlyLoading: false,

    error: null,
    success: false,
    message: ""
};

const CanteenDashboardSlice = createSlice({
    name: "canteenDashboard",

    initialState,

    reducers: {
        resetDashboardState: (state) => {
            state.error = null;
            state.success = false;
            state.message = "";
        }
    },

    extraReducers: (builder) => {

        // DAILY DASHBOARD
        builder
            .addCase(getDailyDashboardStatsThunk.pending, (state) => {
                state.dailyLoading = true;
                state.error = null;
            })

            .addCase(getDailyDashboardStatsThunk.fulfilled, (state, action) => {
                state.dailyLoading = false;
                state.success = true;

                state.dailyStats = action.payload.data || [];
                state.message = action.payload.message || "";
            })

            .addCase(getDailyDashboardStatsThunk.rejected, (state, action) => {
                state.dailyLoading = false;
                state.error = action.payload;
            });


        // MONTHLY DASHBOARD
        builder
            .addCase(getMonthlyDashboardStatsThunk.pending, (state) => {
                state.monthlyLoading = true;
                state.error = null;
            })

            .addCase(getMonthlyDashboardStatsThunk.fulfilled, (state, action) => {
                state.monthlyLoading = false;
                state.success = true;

                state.monthlyStats = action.payload.data || [];
                state.message = action.payload.message || "";
            })

            .addCase(getMonthlyDashboardStatsThunk.rejected, (state, action) => {
                state.monthlyLoading = false;
                state.error = action.payload;
            });
    }
});

export const {
    resetDashboardState
} = CanteenDashboardSlice.actions;
const CanteenDashBoardReducer=CanteenDashboardSlice.reducer;
export default CanteenDashBoardReducer;