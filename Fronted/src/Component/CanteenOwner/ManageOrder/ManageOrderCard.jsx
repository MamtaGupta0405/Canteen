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
} from "lucide-react";
import { toast } from "react-hot-toast";

import { completeBookingThunk } from "../../../Store/CanteenOwner/ManageOrder/ManageOrderApi";

export const ManageOrderCard = ({ booking }) => {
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

  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition duration-300 overflow-hidden">
      {/* CARD HEADER */}
      <div className="px-5 md:px-6 py-4 bg-gray-50 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-orange-100 p-2.5 rounded-xl shrink-0">
            <ShoppingBag size={19} className="text-orange-600" />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Booking Token
            </p>

            <h2 className="text-base md:text-lg font-extrabold text-gray-800 break-all">
              #{booking.bookingToken}
            </h2>
          </div>
        </div>

        <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-3 py-2 rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          Confirmed
        </span>
      </div>

      {/* CARD BODY */}
      <div className="p-5 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CUSTOMER DETAILS */}
          <div className="lg:col-span-3 min-w-0">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
              Customer Details
            </p>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="bg-orange-50 p-2 rounded-lg shrink-0">
                <User size={17} className="text-orange-600" />
              </div>

              <p className="text-sm font-bold text-gray-800 break-words">
                {booking.userId?.name || "Customer"}
              </p>
            </div>

            <div className="flex items-start gap-2.5 mb-3">
              <Mail size={15} className="text-orange-500 shrink-0 mt-0.5" />

              <p className="text-xs text-gray-500 break-all">
                {booking.userId?.email || "N/A"}
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone size={15} className="text-orange-500 shrink-0 mt-0.5" />

              <p className="text-xs text-gray-500 break-words">
                {booking.userId?.contactNumber || "N/A"}
              </p>
            </div>
          </div>

          {/* ORDERED PRODUCTS */}
          <div className="lg:col-span-6 min-w-0 lg:border-l lg:border-r border-gray-100 lg:px-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Ordered Items
              </p>

              <span className="text-[11px] font-semibold bg-orange-50 text-orange-600 px-2.5 py-1 rounded-full">
                {booking.products?.length || 0} Items
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {booking.products?.map((item, index) => (
                <div
                  key={item._id || index}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <img
                    src={item.productId?.image || "/placeholder.png"}
                    alt={item.productName}
                    className="w-14 h-14 rounded-lg object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800 break-words">
                      {item.productName}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <p className="text-sm font-extrabold text-orange-600 shrink-0">
                    ₹{item.subtotal}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PAYMENT DETAILS */}
          <div className="lg:col-span-3 min-w-0">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
              Payment Summary
            </p>

            <div className="bg-orange-50 rounded-xl p-4 mb-4">
              <p className="text-xs text-gray-500 mb-1">Total Amount</p>

              <div className="flex items-center gap-1">
                <IndianRupee size={21} className="text-orange-600" />

                <h2 className="text-2xl font-extrabold text-orange-600">
                  {booking.totalAmount}
                </h2>
              </div>

              <p className="text-[11px] text-green-700 font-semibold mt-2">
                Payment Successful
              </p>
            </div>

            <button
              onClick={handleCompleteOrder}
              disabled={loading}
              className="w-full bg-gray-900 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <CheckCircle2 size={16} />

              {loading ? "Completing..." : "Complete Order"}
            </button>
          </div>
        </div>
      </div>

      {/* CARD FOOTER */}
      <div className="px-5 md:px-6 py-3 border-t border-gray-100 bg-gray-50">
        <p className="flex items-center gap-2 text-[11px] text-gray-500">
          <Clock size={14} className="text-orange-500" />
          Order Placed:
          <span className="font-semibold text-gray-600">
            {booking.createdAt
              ? new Date(booking.createdAt).toLocaleString("en-IN")
              : "Date unavailable"}
          </span>
        </p>
      </div>
    </div>
  );
};
