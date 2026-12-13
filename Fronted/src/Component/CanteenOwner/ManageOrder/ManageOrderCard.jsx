import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  ShoppingBag,
  User,
  IndianRupee,
  Loader2,
  BadgeCheck,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { completeBookingThunk } from "../../../Store/CanteenOwner/ManageOrder/ManageOrderApi";

/* "5 min ago" style text */
const timeAgo = (date) => {
  if (!date) return "";
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  const days = Math.floor(diff / 86400);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
};

export const ManageOrderCard = ({ booking, index = 0 }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleCompleteOrder = async () => {
    try {
      setLoading(true);

      const response = await dispatch(
        completeBookingThunk(booking._id),
      ).unwrap();

      toast.success(response.message || "Order completed");
    } catch (error) {
      toast.error(error || "Unable to complete order");
    } finally {
      setLoading(false);
    }
  };

  // Mouse follow spotlight
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="a-fade-up spotlight group relative w-full rounded-3xl bg-white border border-gray-100 shadow-lg shadow-orange-100/50 hover:shadow-2xl hover:shadow-orange-200/60 hover:border-orange-200 hover:-translate-y-1.5 transition-all duration-500 overflow-hidden"
      style={{ animationDelay: `${Math.min(index, 8) * 0.09}s` }}
    >
      {/* TOP ACCENT LINE */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 via-red-500 to-rose-500 a-gradient" />

      {/* CARD HEADER */}
      <div className="relative z-10 px-5 md:px-7 pt-6 pb-4 bg-gradient-to-r from-orange-50 via-white to-white border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-2xl shrink-0 shadow-lg shadow-orange-200 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
            <ShoppingBag size={19} className="text-white" />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
              Booking Token
            </p>

            <h2 className="text-lg md:text-xl font-black text-gray-800 break-all tracking-tight">
              <span className="text-orange-500">#</span>
              {booking.bookingToken}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {booking.createdAt && (
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-gray-500 bg-white border border-gray-200 px-3 py-2 rounded-full shadow-sm">
              <Clock size={12} className="text-orange-500" />
              {timeAgo(booking.createdAt)}
            </span>
          )}

          <span className="flex items-center gap-2 text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3.5 py-2 rounded-full">
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inline-flex w-full h-full rounded-full bg-green-500 a-ring" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-green-500" />
            </span>
            Confirmed
          </span>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="relative z-10 p-5 md:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* CUSTOMER DETAILS */}
          <div className="lg:col-span-3 min-w-0">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
              Customer Details
            </p>

            <div className="flex items-center gap-3 mb-4">
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-400 to-red-500 blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
                <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-white flex items-center justify-center font-black text-lg ring-2 ring-white">
                  {booking.userId?.name?.charAt(0)?.toUpperCase() || (
                    <User size={18} />
                  )}
                </div>
              </div>

              <p className="text-sm font-bold text-gray-800 break-words">
                {booking.userId?.name || "Customer"}
              </p>
            </div>

            <div className="flex items-start gap-2.5 mb-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-orange-50 hover:border-orange-200 transition-all duration-300">
              <Mail size={15} className="text-orange-500 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-600 break-all">
                {booking.userId?.email || "N/A"}
              </p>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-orange-50 hover:border-orange-200 transition-all duration-300">
              <Phone size={15} className="text-orange-500 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-600 break-words">
                {booking.userId?.contactNumber || "N/A"}
              </p>
            </div>
          </div>

          {/* ORDERED PRODUCTS */}
          <div className="lg:col-span-6 min-w-0 lg:border-l lg:border-r border-dashed border-gray-200 lg:px-7">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                Ordered Items
              </p>

              <span className="text-[11px] font-bold bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
                {booking.products?.length || 0}{" "}
                {booking.products?.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {booking.products?.map((item, i) => (
                <div
                  key={item._id || i}
                  className="a-fade-up group/item flex items-center gap-4 p-3 bg-gray-50 hover:bg-orange-50 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md hover:shadow-orange-100 hover:translate-x-1.5 transition-all duration-300"
                  style={{ animationDelay: `${0.25 + i * 0.08}s` }}
                >
                  <div className="relative shrink-0">
                    <div className="overflow-hidden rounded-xl w-16 h-16 ring-1 ring-gray-200 shadow-sm bg-white">
                      <img
                        src={item.productId?.image || "/placeholder.png"}
                        alt={item.productName}
                        className="w-full h-full object-cover group-hover/item:scale-125 group-hover/item:rotate-2 transition-transform duration-500"
                      />
                    </div>

                    <span className="absolute -top-2 -right-2 min-w-[22px] h-[22px] px-1 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-[10px] font-black text-white shadow-md shadow-orange-300 ring-2 ring-white a-pop">
                      {item.quantity}×
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800 break-words">
                      {item.productName}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <p className="text-base font-black shrink-0 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                    ₹{item.subtotal}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PAYMENT DETAILS */}
          <div className="lg:col-span-3 min-w-0">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
              Payment Summary
            </p>

            <div className="a-gradient relative overflow-hidden bg-gradient-to-br from-orange-500 via-red-500 to-rose-500 rounded-2xl p-5 mb-4 text-white shadow-xl shadow-orange-200">
              <div className="absolute -right-8 -top-8 w-28 h-28 bg-white/15 rounded-full" />
              <div className="absolute -left-6 -bottom-10 w-24 h-24 bg-black/10 rounded-full" />

              <p className="relative text-xs text-orange-100 mb-1 font-medium">
                Total Amount
              </p>

              <div className="relative flex items-center gap-0.5">
                <IndianRupee size={24} strokeWidth={3} />
                <h2 className="text-4xl font-black tabular-nums">
                  {booking.totalAmount}
                </h2>
              </div>

              <p className="relative text-[11px] font-bold mt-3 flex items-center gap-1.5 bg-white/20 backdrop-blur w-fit px-3 py-1.5 rounded-full">
                <BadgeCheck size={13} />
                Payment Successful
              </p>
            </div>

            <button
              onClick={handleCompleteOrder}
              disabled={loading}
              className="shine relative overflow-hidden w-full bg-gray-900 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-600 text-white disabled:opacity-60 disabled:cursor-not-allowed py-3.5 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 shadow-lg hover:shadow-green-200 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <CheckCircle2 size={16} />
              )}

              {loading ? "Completing..." : "Complete Order"}
            </button>
          </div>
        </div>
      </div>

      {/* CARD FOOTER */}
      <div className="relative z-10 px-5 md:px-7 py-3 border-t border-gray-100 bg-gray-50/80">
        <p className="flex items-center gap-2 text-[11px] text-gray-500">
          <Clock size={14} className="text-orange-500" />
          Order Placed:
          <span className="font-semibold text-gray-700">
            {booking.createdAt
              ? new Date(booking.createdAt).toLocaleString("en-IN")
              : "Date unavailable"}
          </span>
        </p>
      </div>
    </div>
  );
};
