import React, { useState } from "react";
import {
  CalendarDays,
  Hash,
  CheckCircle2,
  ClipboardCheck,
  ChefHat,
  BellRing,
  PackageCheck,
  Ban,
  ChevronDown,
  Receipt,
} from "lucide-react";

const STEPS = [
  { key: "confirmed", label: "Confirmed", icon: ClipboardCheck },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "ready", label: "Ready", icon: BellRing },
  { key: "completed", label: "Completed", icon: PackageCheck },
];

const STATUS_STYLES = {
  confirmed: {
    badge: "bg-sky-100 text-sky-700",
    dot: "bg-sky-500",
    accent: "from-sky-400 to-blue-600",
  },
  preparing: {
    badge: "bg-amber-100 text-amber-700",
    dot: "bg-amber-500",
    accent: "from-amber-400 to-orange-500",
  },
  ready: {
    badge: "bg-green-100 text-green-700",
    dot: "bg-green-500",
    accent: "from-green-400 to-emerald-500",
  },
  completed: {
    badge: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
    accent: "from-emerald-400 to-teal-500",
  },
  cancelled: {
    badge: "bg-red-100 text-red-700",
    dot: "bg-red-500",
    accent: "from-red-400 to-rose-500",
  },
};

const VISIBLE_ITEMS = 2;

// Note: od-* animation classes Orders.jsx ke <style> mein defined hain.
export const OrdersCard = ({ booking, index = 0 }) => {
  const [expanded, setExpanded] = useState(false);

  const status = booking.bookingStatus;
  const style = STATUS_STYLES[status] || {
    badge: "bg-gray-100 text-gray-600",
    dot: "bg-gray-400",
    accent: "from-gray-300 to-gray-500",
  };

  const isCancelled = status === "cancelled";
  const isReady = status === "ready";
  const isActive = ["confirmed", "preparing", "ready"].includes(status);

  const products = booking.products || [];
  const currentStep = STEPS.findIndex((s) => s.key === status);
  const progress =
    currentStep <= 0 ? 0 : (currentStep / (STEPS.length - 1)) * 100;

  const shownProducts = expanded ? products : products.slice(0, VISIBLE_ITEMS);
  const hiddenCount = products.length - VISIBLE_ITEMS;

  return (
    <div
      className={`od-up group relative overflow-hidden rounded-3xl border bg-white/95 shadow-xl shadow-orange-900/5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/15 ${
        isReady ? "od-glow border-green-300" : "border-orange-100"
      }`}
      style={{ "--d": `${Math.min(index, 8) * 90}ms` }}
    >
      {/* Left accent strip */}
      <div
        className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${style.accent}`}
      />

      {/* ============ Header ============ */}
      <div className="flex flex-col justify-between gap-4 p-5 pl-7 sm:flex-row sm:items-center sm:p-6 sm:pl-8">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-1.5 text-sm font-extrabold text-white shadow-md shadow-orange-500/25 transition-transform duration-300 group-hover:scale-105">
              <Hash size={14} />
              {booking.bookingToken}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${style.badge}`}
            >
              <span className="relative flex h-2 w-2">
                {isActive && (
                  <span
                    className={`od-ping absolute inline-flex h-full w-full rounded-full ${style.dot}`}
                  />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${style.dot}`}
                />
              </span>
              {status}
            </span>
          </div>

          <p className="flex items-center gap-2 text-sm text-[#8a6a52]">
            <CalendarDays size={15} className="text-orange-400" />
            {new Date(booking.bookingDate).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="sm:text-right">
          <p className="text-xs font-bold text-[#b8998a]">Total Amount</p>
          <h3 className="od-display text-3xl font-extrabold text-orange-500">
            ₹{booking.totalAmount}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs font-bold text-green-600 sm:justify-end">
            <CheckCircle2 size={14} />
            Payment Successful
          </p>
        </div>
      </div>

      {/* ============ Ready banner ============ */}
      {isReady && (
        <div className="od-expand mx-5 mb-2 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 sm:mx-6 sm:ml-8">
          <BellRing size={20} className="od-ring shrink-0 text-green-600" />
          <p className="text-sm font-bold text-green-700">
            Your order is ready, pick it up from the counter!
          </p>
        </div>
      )}

      {/* ============ Progress tracker / cancelled ============ */}
      <div className="px-5 pb-6 pl-7 pt-3 sm:px-6 sm:pl-8">
        {isCancelled ? (
          <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-100 text-red-500">
              <Ban size={18} />
            </span>
            <p className="text-sm font-bold text-red-600">
              This order was cancelled.
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Track */}
            <div className="absolute left-[12.5%] right-[12.5%] top-[18px] h-1 rounded-full bg-orange-100">
              <div
                className="od-fill h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                style={{ "--w": `${progress}%` }}
              />
            </div>

            <div className="relative grid grid-cols-4">
              {STEPS.map(({ key, label, icon: Icon }, i) => {
                const done = i < currentStep;
                const current = i === currentStep;
                const isFinal = current && key === "completed";

                return (
                  <div key={key} className="flex flex-col items-center">
                    <div className="relative">
                      {current && !isFinal && (
                        <span className="od-ping absolute inset-0 rounded-full bg-orange-400" />
                      )}
                      <div
                        className={`relative grid h-10 w-10 place-items-center rounded-full border-2 transition-all duration-500 ${
                          done || isFinal
                            ? "border-transparent bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30"
                            : current
                              ? "scale-110 border-orange-500 bg-white text-orange-600 shadow-lg shadow-orange-500/20"
                              : "border-orange-100 bg-white text-[#c4a592]"
                        }`}
                      >
                        {done || isFinal ? (
                          <CheckCircle2 size={18} className="od-check" />
                        ) : (
                          <Icon size={17} />
                        )}
                      </div>
                    </div>
                    <p
                      className={`mt-2 text-center text-[11px] font-bold sm:text-xs ${
                        done || current ? "text-[#2b1608]" : "text-[#b8998a]"
                      }`}
                    >
                      {label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ============ Products ============ */}
      <div className="border-t border-dashed border-orange-200 px-5 py-5 pl-7 sm:px-6 sm:pl-8">
        <div className="space-y-3">
          {shownProducts.map((item, i) => (
            <div
              key={item._id || i}
              className={`group/item flex items-center justify-between gap-4 rounded-2xl p-2 transition-colors duration-300 hover:bg-orange-50 ${
                i >= VISIBLE_ITEMS ? "od-expand" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-orange-100 bg-orange-50 shadow-md shadow-orange-900/5">
                  <img
                    src={item.productId?.image || "/food-placeholder.png"}
                    alt={item.productName}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/food-placeholder.png";
                    }}
                  />
                </div>

                <div className="min-w-0">
                  <h4 className="truncate font-bold text-[#2b1608]">
                    {item.productName}
                  </h4>

                  <p className="mt-1 text-sm text-[#8a6a52]">
                    ₹{item.price} × {item.quantity}
                  </p>

                  <span className="mt-1.5 inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700">
                    Qty {item.quantity}
                  </span>
                </div>
              </div>

              <p className="od-display shrink-0 text-lg font-extrabold text-[#2b1608]">
                ₹{item.subtotal}
              </p>
            </div>
          ))}
        </div>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-bold text-orange-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white active:scale-95"
          >
            {expanded ? "Show less" : `Show ${hiddenCount} more`}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>

      {/* ============ Footer ============ */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 bg-gradient-to-r from-orange-50 to-amber-50 px-5 py-4 pl-7 sm:px-6 sm:pl-8">
        <p className="flex items-center gap-2 text-sm text-[#8a6a52]">
          <Receipt size={16} className="text-orange-400" />
          Payment:
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700">
            Paid
          </span>
        </p>

        <p className="text-sm font-bold text-[#4a2a14]">
          {products.length} {products.length === 1 ? "Item" : "Items"}
        </p>
      </div>
    </div>
  );
};
