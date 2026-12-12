import React, { useEffect, useState } from "react";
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
  Timer,
  ShoppingBag,
} from "lucide-react";

const STEPS = [
  { key: "confirmed", label: "Confirmed", icon: ClipboardCheck },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "ready", label: "Ready", icon: BellRing },
  { key: "completed", label: "Completed", icon: PackageCheck },
];

// Light, warm cafe ticket header ke hisaab se status colours
const STATUS_STYLES = {
  confirmed: {
    headerBg: "from-sky-50/90 via-white to-blue-50/70",
    badge: "border-sky-200 bg-sky-100/80 text-sky-700",
    dot: "bg-sky-500",
    accent: "from-sky-400 to-blue-500",
    glow: "bg-sky-300",
  },
  preparing: {
    headerBg: "from-amber-50/90 via-white to-orange-50/80",
    badge: "border-amber-200 bg-amber-100/80 text-amber-800",
    dot: "bg-amber-500",
    accent: "from-amber-400 to-orange-500",
    glow: "bg-amber-300",
  },
  ready: {
    headerBg: "from-emerald-50/90 via-white to-green-50/80",
    badge: "border-emerald-200 bg-emerald-100/80 text-emerald-700",
    dot: "bg-emerald-500",
    accent: "from-emerald-400 to-green-500",
    glow: "bg-emerald-300",
  },
  completed: {
    headerBg: "from-teal-50/80 via-white to-emerald-50/60",
    badge: "border-teal-200 bg-teal-100/80 text-teal-700",
    dot: "bg-teal-500",
    accent: "from-teal-400 to-emerald-500",
    glow: "bg-teal-300",
  },
  cancelled: {
    headerBg: "from-rose-50/90 via-white to-red-50/70",
    badge: "border-rose-200 bg-rose-100/80 text-rose-700",
    dot: "bg-rose-500",
    accent: "from-rose-400 to-red-500",
    glow: "bg-rose-300",
  },
};

const FALLBACK_STYLE = {
  headerBg: "from-orange-50/80 via-white to-amber-50/60",
  badge: "border-gray-200 bg-gray-100 text-gray-700",
  dot: "bg-gray-500",
  accent: "from-gray-400 to-gray-500",
  glow: "bg-gray-300",
};

const VISIBLE_ITEMS = 2;

const formatTime = (value) =>
  value
    ? new Date(value).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

export const OrdersCard = ({ booking, index = 0 }) => {
  const [expanded, setExpanded] = useState(false);

  const rawStatus = (booking.bookingStatus || "").toLowerCase().trim();
  const status =
    rawStatus === "pending" || rawStatus === "booked" ? "confirmed" : rawStatus;

  const style = STATUS_STYLES[status] || FALLBACK_STYLE;

  const isCancelled = status === "cancelled";
  const isReady = status === "ready";
  const isActive = ["confirmed", "preparing", "ready"].includes(status);
  const showEta = ["confirmed", "preparing"].includes(status);

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!showEta) return;

    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, [showEta]);

  const minsLeft = booking.estimatedReadyAt
    ? Math.max(
        0,
        Math.ceil((new Date(booking.estimatedReadyAt).getTime() - now) / 60000),
      )
    : null;

  const products = booking.products || [];
  const currentStep = STEPS.findIndex((s) => s.key === status);
  const progress =
    currentStep <= 0 ? 0 : (currentStep / (STEPS.length - 1)) * 100;

  const shownProducts = expanded ? products : products.slice(0, VISIBLE_ITEMS);
  const hiddenCount = products.length - VISIBLE_ITEMS;

  const stepTimes = {
    confirmed: formatTime(booking.createdAt || booking.bookingDate),
    preparing: formatTime(booking.preparingAt),
    ready: formatTime(booking.readyAt),
    completed: formatTime(booking.completedAt),
  };

  return (
    <article
      className={`od-up group relative overflow-hidden rounded-[28px] border bg-white shadow-lg shadow-orange-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 ${
        isReady ? "od-glow border-emerald-300" : "border-orange-100"
      }`}
      style={{ "--d": `${Math.min(index, 8) * 90}ms` }}
    >
      {/* ============ Ticket header (Soft Warm Light) ============ */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${style.headerBg} px-5 pb-7 pt-7 sm:px-7`}
      >
        <div
          className={`absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r ${style.accent}`}
        />
        <div className="od-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]" />
        <div
          className={`pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-35 blur-3xl transition-transform duration-700 group-hover:scale-150 ${style.glow}`}
        />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8a6a52]">
              <Hash size={13} className="text-orange-500" />
              Pickup token
            </p>

            <h3 className="od-display mt-1 text-5xl font-extrabold leading-none tracking-tight text-[#2b1608] transition-transform duration-300 group-hover:translate-x-1">
              <span className="od-gradient-text">{booking.bookingToken}</span>
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold capitalize shadow-2xs ${style.badge}`}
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
                {booking.bookingStatus || status}
              </span>

              {showEta && minsLeft !== null && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white/90 px-3 py-1.5 text-xs font-bold text-orange-700 shadow-2xs">
                  <Timer size={13} className="text-orange-500" />
                  {minsLeft > 0
                    ? `Ready in ~${minsLeft} min`
                    : "Almost ready..."}
                </span>
              )}
            </div>

            <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#7c5840] sm:text-sm">
              <CalendarDays size={15} className="text-orange-500" />
              {new Date(booking.bookingDate).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100/80 bg-white/80 px-4 py-3 backdrop-blur-xs sm:text-right">
            <p className="text-xs font-bold text-[#8a6a52]">Total Amount</p>
            <h4 className="od-display text-3xl font-extrabold text-[#2b1608] sm:text-4xl">
              ₹{booking.totalAmount}
            </h4>
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 size={13} />
              Payment Successful
            </p>
          </div>
        </div>
      </div>

      {/* ============ Ticket perforation ============ */}
      <div className="relative h-0">
        <span className="absolute -left-3 -top-3 z-10 h-6 w-6 rounded-full border border-orange-100 bg-[#fffaf5]" />
        <span className="absolute -right-3 -top-3 z-10 h-6 w-6 rounded-full border border-orange-100 bg-[#fffaf5]" />
        <span className="absolute left-5 right-5 top-0 border-t-2 border-dashed border-orange-200/80" />
      </div>

      {/* ============ Body ============ */}
      <div className="px-5 pb-5 pt-8 sm:px-7">
        {/* Ready banner */}
        {isReady && (
          <div className="od-expand mb-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 px-4 py-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500 text-white shadow-md shadow-emerald-500/25">
              <BellRing size={19} className="od-ring" />
            </span>
            <p className="text-sm font-bold text-emerald-800">
              Your order is ready, pick it up from the counter!
            </p>
          </div>
        )}

        {/* Progress tracker / cancelled */}
        {isCancelled ? (
          <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red-100 text-red-500">
              <Ban size={19} />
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
                const time = done || current ? stepTimes[key] : null;

                return (
                  <div key={key} className="flex flex-col items-center">
                    <div className="relative">
                      {current && !isFinal && (
                        <span className="od-ping absolute inset-0 rounded-full bg-orange-400" />
                      )}
                      <div
                        className={`relative grid h-10 w-10 place-items-center rounded-full border-2 transition-all duration-500 ${
                          done || isFinal
                            ? "border-transparent bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25"
                            : current
                              ? "scale-110 border-orange-500 bg-white text-orange-600 shadow-md shadow-orange-500/20"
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

                    {time && (
                      <p className="mt-0.5 text-center text-[10px] font-semibold text-[#b8998a] sm:text-[11px]">
                        {time}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Products */}
        <div className="mt-7 border-t border-dashed border-orange-200/80 pt-5">
          <p className="mb-3 flex items-center gap-2 text-sm font-extrabold text-[#2b1608]">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-100 text-orange-600">
              <ShoppingBag size={14} />
            </span>
            Your items
          </p>

          <div className="space-y-2">
            {shownProducts.map((item, i) => (
              <div
                key={item._id || i}
                className={`group/item flex items-center justify-between gap-4 rounded-2xl border border-transparent p-2.5 transition-all duration-300 hover:border-orange-100 hover:bg-[#fffaf5] ${
                  i >= VISIBLE_ITEMS ? "od-expand" : ""
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl border border-orange-100 bg-orange-50 shadow-sm">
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
      </div>

      {/* ============ Footer (Warm Cream Light) ============ */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 bg-[#fff7ed] px-5 py-3.5 sm:px-7">
        <p className="flex items-center gap-2 text-sm font-medium text-[#7c5840]">
          <Receipt size={16} className="text-orange-500" />
          Payment
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
            Paid
          </span>
        </p>

        <p className="text-sm font-extrabold text-[#2b1608]">
          {products.length} {products.length === 1 ? "Item" : "Items"}
        </p>
      </div>
    </article>
  );
};
