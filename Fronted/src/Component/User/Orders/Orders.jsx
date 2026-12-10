import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyBookingsThunk } from "../../../Store/Booking/BookingApi";
import { OrdersCard } from "./OrdersCard";
import { ShoppingBag, PackageCheck, Clock, RefreshCw } from "lucide-react";

export const Orders = () => {
  const dispatch = useDispatch();

  const { bookings, loading, error } = useSelector(
    (state) => state.BookingReducer,
  );
  console.log(bookings);
  

  useEffect(() => {
    dispatch(getMyBookingsThunk());
  }, [dispatch]);

  const totalOrders = bookings?.length || 0;

  const completedOrders =
    bookings?.filter((item) => item.bookingStatus === "completed").length || 0;

  const activeOrders =
    bookings?.filter((item) =>
      ["confirmed", "preparing", "ready"].includes(item.bookingStatus),
    ).length || 0;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-orange-500">
            CampusBite
          </p>

          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-gray-500">
            Track your orders and view your previous purchases.
          </p>
        </div>

        <button
          onClick={() => dispatch(getMyBookingsThunk())}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border bg-white px-5 py-3 font-semibold text-gray-700 shadow-sm hover:border-orange-400 hover:text-orange-500"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh Orders
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <ShoppingBag size={23} />
          </div>
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="mt-1 text-3xl font-bold">{totalOrders}</h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Clock size={23} />
          </div>
          <p className="text-sm text-gray-500">Active Orders</p>
          <h2 className="mt-1 text-3xl font-bold">{activeOrders}</h2>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
            <PackageCheck size={23} />
          </div>
          <p className="text-sm text-gray-500">Completed Orders</p>
          <h2 className="mt-1 text-3xl font-bold">{completedOrders}</h2>
        </div>
      </div>

      {/* Order History */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Order History</h2>

        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
          {totalOrders} Orders
        </span>
      </div>

      {loading && bookings?.length === 0 ? (
        <div className="rounded-2xl bg-white py-16 text-center">
          <RefreshCw
            className="mx-auto mb-3 animate-spin text-orange-500"
            size={30}
          />
          <p className="text-gray-500">Loading your orders...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-white py-12 text-center">
          <p className="font-semibold text-red-500">{error}</p>
          <button
            onClick={() => dispatch(getMyBookingsThunk())}
            className="mt-4 rounded-lg bg-orange-500 px-5 py-2 text-white"
          >
            Try Again
          </button>
        </div>
      ) : bookings?.length > 0 ? (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <OrdersCard key={booking._id} booking={booking} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed bg-white px-5 py-16 text-center">
          <ShoppingBag className="mx-auto mb-4 text-orange-500" size={40} />

          <h3 className="text-xl font-bold text-gray-900">No Orders Yet!</h3>

          <p className="mt-2 text-gray-500">
            Your delicious food orders will appear here.
          </p>
        </div>
      )}
    </div>
  );
};
