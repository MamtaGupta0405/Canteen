
import React from "react";
import {
  CalendarDays,
  Hash,
  CheckCircle2,
} from "lucide-react";

export const OrdersCard = ({ booking }) => {
  const statusColors = {
    confirmed: "bg-blue-100 text-blue-700",
    preparing: "bg-yellow-100 text-yellow-700",
    ready: "bg-green-100 text-green-700",
    completed: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 font-bold text-gray-800">
              <Hash size={15} />
              {booking.bookingToken}
            </span>

            <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
              statusColors[booking.bookingStatus] || "bg-gray-100 text-gray-600"
            }`}>
              {booking.bookingStatus}
            </span>
          </div>

          <p className="flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={15} />
            {new Date(booking.bookingDate).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="sm:text-right">
          <p className="text-xs font-medium uppercase text-gray-400">
            Total Amount
          </p>
          <h3 className="text-2xl font-extrabold text-orange-500">
            ₹{booking.totalAmount}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-green-600 sm:justify-end">
            <CheckCircle2 size={14} />
            Payment Successful
          </p>
        </div>
      </div>

      {/* Products with Images */}
      <div className="space-y-4 p-5">
        {booking.products?.map((item, index) => (
          <div
            key={item._id || index}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex min-w-0 items-center gap-4">

              <img
                src={item.productId?.image || "/food-placeholder.png"}
                alt={item.productName}
                className="h-20 w-20 shrink-0 rounded-xl object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/food-placeholder.png";
                }}
              />

              <div className="min-w-0">
                <h4 className="font-bold text-gray-800">
                  {item.productName}
                </h4>

                <p className="mt-1 text-sm text-gray-500">
                  ₹{item.price} × {item.quantity}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Quantity: {item.quantity}
                </p>
              </div>
            </div>

            <p className="shrink-0 font-bold text-gray-800">
              ₹{item.subtotal}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4">
        <p className="text-sm text-gray-500">
          Payment: <span className="font-semibold text-green-600">Paid</span>
        </p>

        <p className="text-sm font-semibold text-gray-600">
          {booking.products?.length || 0} Items
        </p>
      </div>
    </div>
  );
};
