
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    getDailyDashboardStatsThunk,
    getMonthlyDashboardStatsThunk
} from "../../../Store/CanteenOwner/CanteenDashboard/CanteenDashboardApi";

import {
    ResponsiveContainer,
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";

import {
    LayoutDashboard,
    ShoppingBag,
    IndianRupee,
    TrendingUp,
    CalendarDays,
    RefreshCw
} from "lucide-react";

export const CanteenDashboard = () => {
    const dispatch = useDispatch();

    const {
        dailyStats = [],
        monthlyStats = [],
        dailyLoading,
        monthlyLoading,
        error
    } = useSelector((state) => state.CanteenDashBoardReducer);

    const [activeTab, setActiveTab] = useState("daily");

    // FETCH DASHBOARD DATA
    useEffect(() => {
        dispatch(getDailyDashboardStatsThunk());
        dispatch(getMonthlyDashboardStatsThunk());
    }, [dispatch]);

    // SELECT GRAPH DATA
    const chartData =
        activeTab === "daily" ? dailyStats : monthlyStats;

    const loading =
        activeTab === "daily" ? dailyLoading : monthlyLoading;

    // TOTAL ORDERS
    const totalOrders = chartData.reduce(
        (total, item) => total + (item.totalOrders || 0),
        0
    );

    // TOTAL SALES
    const totalSales = chartData.reduce(
        (total, item) => total + (item.totalSales || 0),
        0
    );

    // AVERAGE ORDER VALUE
    const averageOrderValue =
        totalOrders > 0 ? totalSales / totalOrders : 0;

    // FORMAT LABEL
    const formattedData = chartData.map((item) => ({
        ...item,
        displayLabel:
            activeTab === "daily"
                ? item.label?.split(" ")[1] || item.label
                : item.label?.slice(5) || item.label
    }));

    const handleRefresh = () => {
        dispatch(getDailyDashboardStatsThunk());
        dispatch(getMonthlyDashboardStatsThunk());
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-7">

            <div className="max-w-[1600px] mx-auto">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                    <div className="flex items-center gap-3">

                        <div className="bg-orange-100 p-3 rounded-xl">
                            <LayoutDashboard
                                size={25}
                                className="text-orange-600"
                            />
                        </div>

                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-800">
                                Dashboard
                            </h1>

                            <p className="text-sm text-gray-500 mt-1">
                                Welcome back! Here's your canteen performance.
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={handleRefresh}
                        disabled={dailyLoading || monthlyLoading}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={dailyLoading || monthlyLoading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>

                </div>

                {/* SUMMARY CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

                    {/* SALES */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div>
                                <p className="text-sm text-gray-500 font-medium">
                                    Total Sales
                                </p>

                                <h2 className="text-2xl font-extrabold text-gray-800 mt-2">
                                    ₹{totalSales.toLocaleString("en-IN")}
                                </h2>
                            </div>

                            <div className="bg-green-100 p-3 rounded-xl">
                                <IndianRupee
                                    size={23}
                                    className="text-green-600"
                                />
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            {activeTab === "daily"
                                ? "Sales in last 24 hours"
                                : "Sales in last 30 days"}
                        </p>

                    </div>

                    {/* ORDERS */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div>
                                <p className="text-sm text-gray-500 font-medium">
                                    Completed Orders
                                </p>

                                <h2 className="text-2xl font-extrabold text-gray-800 mt-2">
                                    {totalOrders}
                                </h2>
                            </div>

                            <div className="bg-orange-100 p-3 rounded-xl">
                                <ShoppingBag
                                    size={23}
                                    className="text-orange-600"
                                />
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            Successfully completed orders
                        </p>

                    </div>

                    {/* AVERAGE */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

                        <div className="flex justify-between items-center">

                            <div>
                                <p className="text-sm text-gray-500 font-medium">
                                    Average Order Value
                                </p>

                                <h2 className="text-2xl font-extrabold text-gray-800 mt-2">
                                    ₹{Math.round(averageOrderValue).toLocaleString("en-IN")}
                                </h2>
                            </div>

                            <div className="bg-blue-100 p-3 rounded-xl">
                                <TrendingUp
                                    size={23}
                                    className="text-blue-600"
                                />
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            Average sales per completed order
                        </p>

                    </div>

                </div>

                {/* CHART SECTION */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 md:p-7">

                    {/* CHART HEADER */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">

                        <div>
                            <h2 className="text-lg font-bold text-gray-800">
                                Sales Overview
                            </h2>

                            <p className="text-xs text-gray-500 mt-1">
                                Track your completed orders and revenue
                            </p>
                        </div>

                        {/* DAILY / MONTHLY TOGGLE */}
                        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">

                            <button
                                onClick={() => setActiveTab("daily")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${
                                    activeTab === "daily"
                                        ? "bg-orange-500 text-white shadow-sm"
                                        : "text-gray-500 hover:text-gray-800"
                                }`}
                            >
                                <CalendarDays size={15} />
                                Daily
                            </button>

                            <button
                                onClick={() => setActiveTab("monthly")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${
                                    activeTab === "monthly"
                                        ? "bg-orange-500 text-white shadow-sm"
                                        : "text-gray-500 hover:text-gray-800"
                                }`}
                            >
                                <CalendarDays size={15} />
                                Monthly
                            </button>

                        </div>

                    </div>

                    {/* CHART */}
                    {loading ? (

                        <div className="h-[350px] flex flex-col items-center justify-center">
                            <div className="w-9 h-9 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />

                            <p className="text-sm text-gray-500 mt-4">
                                Loading graph data...
                            </p>
                        </div>

                    ) : error ? (

                        <div className="h-[350px] flex items-center justify-center text-center">
                            <p className="text-sm text-red-500">
                                {error}
                            </p>
                        </div>

                    ) : chartData.length > 0 ? (

                        <div className="w-full h-[350px]">

                            <ResponsiveContainer width="100%" height="100%">

                                <ComposedChart
                                    data={formattedData}
                                    margin={{
                                        top: 10,
                                        right: 15,
                                        left: 5,
                                        bottom: 5
                                    }}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#eeeeee"
                                    />

                                    <XAxis
                                        dataKey="displayLabel"
                                        tick={{ fontSize: 11, fill: "#888888" }}
                                        axisLine={false}
                                        tickLine={false}
                                        minTickGap={15}
                                    />

                                    <YAxis
                                        yAxisId="sales"
                                        tick={{ fontSize: 11, fill: "#888888" }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={(value) => `₹${value}`}
                                    />

                                    <YAxis
                                        yAxisId="orders"
                                        orientation="right"
                                        allowDecimals={false}
                                        tick={{ fontSize: 11, fill: "#888888" }}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            borderRadius: "12px",
                                            border: "1px solid #eeeeee",
                                            fontSize: "12px"
                                        }}
                                        formatter={(value, name) => [
                                            name === "Sales"
                                                ? `₹${Number(value).toLocaleString("en-IN")}`
                                                : value,
                                            name
                                        ]}
                                        labelFormatter={(label) => `Time: ${label}`}
                                    />

                                    <Legend
                                        wrapperStyle={{
                                            fontSize: "12px",
                                            paddingTop: "15px"
                                        }}
                                    />

                                    <Bar
                                        yAxisId="sales"
                                        dataKey="totalSales"
                                        name="Sales"
                                        fill="#f97316"
                                        radius={[5, 5, 0, 0]}
                                        maxBarSize={45}
                                    />

                                    <Line
                                        yAxisId="orders"
                                        type="monotone"
                                        dataKey="totalOrders"
                                        name="Orders"
                                        stroke="#2563eb"
                                        strokeWidth={3}
                                        dot={{
                                            r: 3,
                                            fill: "#2563eb"
                                        }}
                                        activeDot={{ r: 6 }}
                                    />

                                </ComposedChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <div className="h-[350px] flex flex-col items-center justify-center text-center">

                            <div className="bg-orange-50 p-4 rounded-full mb-3">
                                <ShoppingBag
                                    size={30}
                                    className="text-orange-400"
                                />
                            </div>

                            <h3 className="text-sm font-bold text-gray-700">
                                No Completed Orders
                            </h3>

                            <p className="text-xs text-gray-400 mt-2">
                                No sales data available for this period.
                            </p>

                        </div>

                    )}

                    {/* CHART FOOTER */}
                    <div className="border-t border-gray-100 mt-5 pt-4">

                        <p className="text-xs text-gray-400">
                            {activeTab === "daily"
                                ? "Showing completed orders from the last 24 hours (hour-wise)."
                                : "Showing completed orders from the last 30 days (day-wise)."}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};
