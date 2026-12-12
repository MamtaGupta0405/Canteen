import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Search, ShoppingBag, RefreshCw, ArrowLeft } from "lucide-react";

import { getConfirmedBookingsThunk } from "../../../Store/CanteenOwner/ManageOrder/ManageOrderApi";
import { ManageOrderCard } from "./ManageOrderCard";

export const ManageOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    bookings = [],
    totalBookings = 0,
    loading,
  } = useSelector((state) => state.ManageOrderReducer);

  const [search, setSearch] = useState("");

  // FETCH CONFIRMED BOOKINGS
  useEffect(() => {
    dispatch(getConfirmedBookingsThunk());
  }, [dispatch]);

  // SEARCH FILTER
  const filteredBookings = bookings.filter((booking) => {
    const searchValue = search.toLowerCase().trim();

    const token = booking.bookingToken?.toString().toLowerCase() || "";

    const customerName = booking.userId?.name?.toLowerCase() || "";

    const email = booking.userId?.email?.toLowerCase() || "";

    const productName =
      booking.products
        ?.map((item) => item.productName?.toLowerCase() || "")
        .join(" ") || "";

    return (
      token.includes(searchValue) ||
      customerName.includes(searchValue) ||
      email.includes(searchValue) ||
      productName.includes(searchValue)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* LEFT SECTION */}
            <div className="flex items-center gap-4">
              {/* BACK BUTTON */}
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 text-gray-600 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition duration-200"
                title="Go Back"
              >
                <ArrowLeft size={20} />
              </button>

              {/* PAGE TITLE */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl shadow-md shadow-orange-200">
                  <ShoppingBag size={22} className="text-white" />
                </div>

                <div>
                  <h1 className="text-lg md:text-xl font-extrabold text-gray-800 tracking-tight">
                    Manage Orders
                  </h1>

                  <p className="text-xs text-gray-500 mt-0.5">
                    Manage your canteen bookings
                  </p>
                </div>
              </div>
            </div>

            {/* SEARCH BAR */}
            <div className="relative w-full sm:w-80 md:w-96">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search token, customer, product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-400 outline-none transition duration-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-[1500px] mx-auto px-4 md:px-8 py-7">
        {/* PAGE HEADING */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-gray-800">
              Confirmed Orders
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              You have {totalBookings} confirmed bookings
            </p>
          </div>

          {/* ORDER COUNT */}
          <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2.5 rounded-xl">
            <ShoppingBag size={16} />

            <span className="text-xs font-bold">
              {filteredBookings.length} Orders
            </span>
          </div>
        </div>

        {/* ================= BOOKING LIST ================= */}
        {loading ? (
          <div className="bg-white border border-gray-200 rounded-2xl py-16 text-center">
            <RefreshCw
              size={28}
              className="mx-auto text-orange-500 animate-spin mb-3"
            />

            <p className="text-sm font-semibold text-gray-600">
              Loading bookings...
            </p>
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="flex flex-col gap-5">
            {filteredBookings.map((booking) => (
              <ManageOrderCard key={booking._id} booking={booking} />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="bg-white border border-gray-200 rounded-2xl py-16 px-5 text-center">
            <div className="bg-orange-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShoppingBag size={28} className="text-orange-500" />
            </div>

            <h3 className="text-base font-bold text-gray-800">
              No Orders Found
            </h3>

            <p className="text-xs text-gray-500 mt-2">
              {search
                ? "Try searching with another keyword."
                : "There are no confirmed bookings right now."}
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-4 text-xs font-bold text-orange-600 hover:text-orange-700"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
