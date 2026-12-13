import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getMyBookingsThunk } from "../../../Store/Booking/BookingApi";
import { OrdersCard } from "./OrdersCard";
import {
  ShoppingBag,
  PackageCheck,
  Clock,
  RefreshCw,
  Utensils,
  ArrowRight,
  ArrowLeft,
  Home,
  AlertTriangle,
  Sparkles,
  Search,
  X,
} from "lucide-react";

const PARTICLES = [
  { e: "🍔", left: "7%", dur: "14s", delay: "0s", size: "1.7rem" },
  { e: "🍟", left: "23%", dur: "18s", delay: "-6s", size: "1.5rem" },
  { e: "☕", left: "41%", dur: "16s", delay: "-3s", size: "1.6rem" },
  { e: "🍕", left: "59%", dur: "20s", delay: "-9s", size: "1.7rem" },
  { e: "🍩", left: "77%", dur: "15s", delay: "-4s", size: "1.5rem" },
  { e: "🍰", left: "91%", dur: "19s", delay: "-11s", size: "1.6rem" },
];

const ACTIVE_STATUSES = [
  "pending",
  "booked",
  "confirmed",
  "preparing",
  "ready",
];

const getStatus = (item) => (item?.bookingStatus || "").toLowerCase().trim();

const useCountUp = (target, duration = 900) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let raf;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
};

const StatCard = ({ icon: Icon, label, value, tint, delay }) => {
  const shown = useCountUp(value);

  return (
    <div
      className={`od-up group relative overflow-hidden rounded-3xl border bg-white/90 p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-white ${tint.border} ${tint.shadow}`}
      style={{ "--d": `${delay}ms` }}
    >
      <div
        className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-25 blur-2xl transition-transform duration-500 group-hover:scale-150 ${tint.glow}`}
      />
      <div className="relative flex items-center gap-4">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-md transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 ${tint.icon}`}
        >
          <Icon size={22} />
        </div>
        <div>
          <h2 className="od-display text-3xl font-extrabold leading-none text-[#2b1608]">
            {shown}
          </h2>
          <p className="mt-1.5 text-xs font-bold text-[#7c5840] sm:text-sm">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
};

const tints = {
  orange: {
    icon: "bg-gradient-to-br from-orange-500 to-amber-500 shadow-orange-500/25",
    glow: "bg-orange-300",
    border: "border-orange-200/80 hover:border-orange-300",
    shadow: "shadow-orange-900/5 hover:shadow-orange-500/15",
  },
  sky: {
    icon: "bg-gradient-to-br from-sky-500 to-blue-500 shadow-sky-500/25",
    glow: "bg-sky-300",
    border: "border-sky-200/80 hover:border-sky-300",
    shadow: "shadow-sky-900/5 hover:shadow-sky-500/15",
  },
  green: {
    icon: "bg-gradient-to-br from-emerald-500 to-green-500 shadow-emerald-500/25",
    glow: "bg-emerald-300",
    border: "border-emerald-200/80 hover:border-emerald-300",
    shadow: "shadow-emerald-900/5 hover:shadow-emerald-500/15",
  },
};

const SkeletonCard = () => (
  <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div className="space-y-3">
        <div className="od-skel h-5 w-32 rounded-full" />
        <div className="od-skel h-4 w-44 rounded-full" />
      </div>
      <div className="od-skel h-9 w-24 rounded-xl" />
    </div>
    <div className="mt-6 flex items-center gap-4">
      <div className="od-skel h-20 w-20 rounded-2xl" />
      <div className="flex-1 space-y-3">
        <div className="od-skel h-4 w-2/3 rounded-full" />
        <div className="od-skel h-3 w-1/3 rounded-full" />
      </div>
    </div>
  </div>
);

export const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { bookings, loading, error } = useSelector(
    (state) => state.BookingReducer,
  );

  useEffect(() => {
    dispatch(getMyBookingsThunk());
  }, [dispatch]);

  const list = bookings || [];

  const totalOrders = list.length;

  const completedOrders = list.filter(
    (item) => getStatus(item) === "completed",
  ).length;

  const activeOrders = list.filter((item) =>
    ACTIVE_STATUSES.includes(getStatus(item)),
  ).length;

  const cancelledOrders = list.filter(
    (item) => getStatus(item) === "cancelled",
  ).length;

  const hasActive = activeOrders > 0;

  useEffect(() => {
    if (!hasActive) return;

    const refetch = () => {
      if (document.visibilityState === "visible") {
        dispatch(getMyBookingsThunk());
      }
    };

    const id = setInterval(refetch, 15000);
    document.addEventListener("visibilitychange", refetch);

    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", refetch);
    };
  }, [hasActive, dispatch]);

  const filtered = useMemo(() => {
    const rawQuery = searchQuery.toLowerCase().trim();
    const cleanTokenQuery = rawQuery.replace(/^#/, "");

    return list.filter((booking) => {
      const st = getStatus(booking);
      const matchesStatus =
        filter === "all" ||
        (filter === "active" && ACTIVE_STATUSES.includes(st)) ||
        (filter === "completed" && st === "completed") ||
        (filter === "cancelled" && st === "cancelled");

      if (!matchesStatus) return false;

      if (!rawQuery) return true;

      const tokenStr = String(booking.bookingToken ?? "").toLowerCase();
      const matchesToken =
        tokenStr.includes(rawQuery) ||
        (cleanTokenQuery && tokenStr.includes(cleanTokenQuery));

      const products = booking.products || [];
      const matchesItem = products.some((p) => {
        const itemName = (
          p.productName ||
          p.productId?.productName ||
          ""
        ).toLowerCase();
        return itemName.includes(rawQuery);
      });

      return matchesToken || matchesItem;
    });
  }, [list, filter, searchQuery]);

  const tabs = [
    { key: "all", label: "All", count: totalOrders },
    { key: "active", label: "Active", count: activeOrders },
    { key: "completed", label: "Completed", count: completedOrders },
    { key: "cancelled", label: "Cancelled", count: cancelledOrders },
  ];

  const resetAllFilters = () => {
    setFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="od-body relative min-h-screen bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .od-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .od-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .od-up { animation: odUp .8s cubic-bezier(.2,.7,.2,1) both; animation-delay: var(--d, 0ms); }
        @keyframes odUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

        .od-pop { animation: odPop .7s cubic-bezier(.3,1.3,.5,1) both; animation-delay: var(--d, 0ms); }
        @keyframes odPop { from { opacity: 0; transform: scale(.92) translateY(16px); } to { opacity: 1; transform: none; } }

        .od-drop { animation: odDrop .7s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes odDrop { from { opacity: 0; transform: translateY(-100%); } to { opacity: 1; transform: none; } }

        .od-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: odGradient 5s linear infinite;
        }
        @keyframes odGradient { to { background-position: 250% 0; } }

        .od-blob { animation: odBlob 14s ease-in-out infinite; }
        @keyframes odBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(35px,-25px) scale(1.1); }
          66% { transform: translate(-25px,22px) scale(.94); }
        }

        .od-rise {
          position: absolute; bottom: -2.5rem; opacity: 0;
          animation: odRise var(--dur, 16s) linear infinite;
          animation-delay: var(--delay, 0s);
        }
        @keyframes odRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          12%  { opacity: .45; }
          88%  { opacity: .45; }
          100% { transform: translateY(-24rem) rotate(320deg); opacity: 0; }
        }

        .od-float { animation: odFloat 4.5s ease-in-out infinite; }
        .od-float-2 { animation: odFloat 6s ease-in-out infinite reverse; }
        @keyframes odFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

        .od-live { animation: odLive 1.8s ease-out infinite; }
        @keyframes odLive {
          0% { box-shadow: 0 0 0 0 rgba(249,115,22,.6); }
          70%, 100% { box-shadow: 0 0 0 10px rgba(249,115,22,0); }
        }

        .od-skel {
          background: linear-gradient(90deg, #ffedd5 25%, #fff7ed 50%, #ffedd5 75%);
          background-size: 200% 100%;
          animation: odSkel 1.4s linear infinite;
        }
        @keyframes odSkel { to { background-position: -200% 0; } }

        .od-shine { position: relative; overflow: hidden; }
        .od-shine::after {
          content: ""; position: absolute; top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: odShine 3s ease-in-out infinite;
        }
        .od-shine:disabled::after { display: none; }
        @keyframes odShine { 0% { left: -75%; } 55%, 100% { left: 130%; } }

        .od-dots {
          background-image: radial-gradient(rgba(234,88,12,.14) 1.3px, transparent 1.3px);
          background-size: 22px 22px;
          animation: odDots 30s linear infinite;
        }
        @keyframes odDots { to { background-position: 220px 220px; } }

        .od-line {
          background: linear-gradient(90deg, transparent, #f97316, #fbbf24, #f97316, transparent);
          background-size: 200% 100%;
          animation: odLine 4s linear infinite;
        }
        @keyframes odLine { to { background-position: -200% 0; } }

        .od-fill { width: 0; animation: odFill 1.1s cubic-bezier(.3,.8,.3,1) .4s forwards; }
        @keyframes odFill { to { width: var(--w, 0%); } }

        .od-ping { animation: odPing 1.8s ease-out infinite; }
        @keyframes odPing { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(1.9); opacity: 0; } }

        .od-glow { animation: odGlow 2.2s ease-out infinite; }
        @keyframes odGlow {
          0% { box-shadow: 0 0 0 0 rgba(34,197,94,.35); }
          70%, 100% { box-shadow: 0 0 0 12px rgba(34,197,94,0); }
        }

        .od-ring { animation: odRing 1.6s ease-in-out infinite; transform-origin: top center; }
        @keyframes odRing {
          0%, 100% { transform: rotate(0); }
          20% { transform: rotate(14deg); }
          40% { transform: rotate(-12deg); }
          60% { transform: rotate(8deg); }
          80% { transform: rotate(-4deg); }
        }

        .od-check { animation: odCheck .4s cubic-bezier(.3,1.6,.5,1) both; }
        @keyframes odCheck { from { opacity: 0; transform: scale(.5); } to { opacity: 1; transform: none; } }

        .od-expand { animation: odExpand .4s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes odExpand { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: none; } }

        .od-scroll { scrollbar-width: none; }
        .od-scroll::-webkit-scrollbar { display: none; }

        :focus-visible { outline: 3px solid #f97316; outline-offset: 3px; border-radius: 10px; }

        @media (prefers-reduced-motion: reduce) {
          .od-up, .od-pop, .od-drop, .od-check, .od-expand { opacity: 1; animation: none; transform: none; }
          .od-fill { animation: none; width: var(--w, 0%); }
          .od-gradient-text, .od-blob, .od-float, .od-float-2, .od-live, .od-skel,
          .od-shine::after, .od-dots, .od-ping, .od-glow, .od-ring, .od-line { animation: none; }
          .od-rise { display: none; }
        }
      `}</style>

      {/* ============ Sticky top bar ============ */}
      <header className="od-drop sticky top-0 z-40 border-b border-orange-100 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="group grid h-11 w-11 place-items-center rounded-2xl border border-orange-100 bg-[#fffaf5] text-[#4a2a14] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/25 active:scale-90 cursor-pointer"
            >
              <ArrowLeft
                size={19}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>

            <Link
              to="/"
              className="group flex h-11 items-center gap-2 rounded-2xl border border-orange-100 bg-[#fffaf5] px-4 text-sm font-bold text-[#4a2a14] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/25 active:scale-95"
            >
              <Home
                size={18}
                className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
              />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="od-float grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/25">
              <Utensils size={19} className="text-white" />
            </div>
            <span className="od-display hidden text-lg font-extrabold tracking-tight text-[#2b1608] sm:inline">
              Campus<span className="text-orange-500">Bite</span>
            </span>
          </div>

          <button
            onClick={() => dispatch(getMyBookingsThunk())}
            disabled={loading}
            aria-label="Refresh orders"
            className="od-shine group flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 bg-[length:200%_100%] px-4 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer"
          >
            <RefreshCw
              size={17}
              className={
                loading
                  ? "animate-spin"
                  : "transition-transform duration-500 group-hover:rotate-180"
              }
            />
            <span className="hidden sm:inline">
              {loading ? "Refreshing..." : "Refresh"}
            </span>
          </button>
        </div>
      </header>

      {/* ============ Hero banner (Warm Cream & Sunset Peach) ============ */}
      <section className="relative overflow-hidden border-b border-orange-100/80 bg-gradient-to-br from-[#fff3e6] via-[#fff8f0] to-[#ffedd5]">
        <div className="od-line absolute left-0 right-0 top-0 h-[3px]" />
        <div className="od-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)]" />
        <div className="od-blob pointer-events-none absolute -left-24 -top-24 h-[22rem] w-[22rem] rounded-full bg-orange-300/30 blur-3xl" />
        <div
          className="od-blob pointer-events-none absolute -right-24 top-1/4 h-[20rem] w-[20rem] rounded-full bg-amber-300/30 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="od-blob pointer-events-none absolute -bottom-28 left-1/3 h-[18rem] w-[18rem] rounded-full bg-rose-300/20 blur-3xl"
          style={{ animationDelay: "-10s" }}
        />

        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {PARTICLES.map((p) => (
            <span
              key={p.e}
              className="od-rise"
              style={{
                left: p.left,
                fontSize: p.size,
                "--dur": p.dur,
                "--delay": p.delay,
              }}
            >
              {p.e}
            </span>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div
                className="od-up mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3.5 py-1 text-xs font-bold text-orange-700 shadow-sm backdrop-blur-sm"
                style={{ "--d": "0ms" }}
              >
                <Sparkles size={14} className="text-orange-500" />
                Live Order Tracker
              </div>

              <h1
                className="od-up od-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#2b1608] sm:text-5xl"
                style={{ "--d": "50ms" }}
              >
                My <span className="od-gradient-text">Orders</span>
              </h1>

              <p
                className="od-up mt-2 max-w-md text-sm font-medium text-[#7c5840]"
                style={{ "--d": "100ms" }}
              >
                Track your live food preparation and view your previous
                purchases.
              </p>
            </div>

            {activeOrders > 0 && (
              <div
                className="od-pop inline-flex w-fit items-center gap-2.5 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-orange-700 shadow-sm"
                style={{ "--d": "150ms" }}
              >
                <span className="od-live h-2.5 w-2.5 rounded-full bg-orange-500" />
                {activeOrders} {activeOrders === 1 ? "order" : "orders"} in
                progress
              </div>
            )}
          </div>

          {/* Search Bar Placed High in Hero Section */}
          {list.length > 0 && (
            <div
              className="od-up mt-6 relative group"
              style={{ "--d": "180ms" }}
            >
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9a765c] transition-all duration-300 group-focus-within:scale-110 group-focus-within:text-orange-500"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by pickup token (e.g. 104) or food item name..."
                aria-label="Search orders by token number or item name"
                className="w-full rounded-2xl border border-orange-200/90 bg-white/95 py-3.5 pl-11 pr-11 text-sm font-semibold text-[#2b1608] placeholder:text-[#9a765c] shadow-md shadow-orange-900/5 backdrop-blur-md outline-none transition-all duration-300 hover:border-orange-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/15"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="od-check absolute right-3 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full bg-orange-100 text-orange-700 transition-all hover:bg-orange-500 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              icon={ShoppingBag}
              label="Total Orders"
              value={totalOrders}
              tint={tints.orange}
              delay={230}
            />
            <StatCard
              icon={Clock}
              label="Active Orders"
              value={activeOrders}
              tint={tints.sky}
              delay={310}
            />
            <StatCard
              icon={PackageCheck}
              label="Completed Orders"
              value={completedOrders}
              tint={tints.green}
              delay={390}
            />
          </div>
        </div>
      </section>

      {/* ============ Order list ============ */}
      <main className="relative mx-auto max-w-5xl px-4 pb-14 pt-7 sm:px-6 lg:px-8">
        {/* Section header + filters */}
        <div
          className="od-up mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          style={{ "--d": "450ms" }}
        >
          <div className="flex items-center gap-3">
            <h2 className="od-display text-2xl font-extrabold tracking-tight text-[#2b1608]">
              Order History
            </h2>
            <span className="rounded-full border border-orange-200 bg-orange-100/80 px-3 py-1 text-sm font-bold text-orange-700">
              {filtered.length} {filtered.length === 1 ? "Order" : "Orders"}
            </span>
          </div>

          {/* Segmented filter */}
          <div
            className="od-scroll -mx-1 overflow-x-auto px-1"
            role="tablist"
            aria-label="Filter orders"
          >
            <div className="inline-flex gap-1 rounded-full border border-orange-100 bg-white p-1.5 shadow-sm">
              {tabs.map(({ key, label, count }) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(key)}
                    className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 active:scale-95 cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25"
                        : "text-[#6b4a35] hover:bg-orange-50 hover:text-orange-700"
                    }`}
                  >
                    {label}
                    <span
                      className={`grid min-w-[1.4rem] place-items-center rounded-full px-1.5 text-xs font-extrabold ${
                        active
                          ? "bg-white/25 text-white"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        {loading && list.length === 0 ? (
          <div className="space-y-5">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : error ? (
          <div className="od-pop rounded-3xl border border-red-100 bg-white px-6 py-14 text-center shadow-xl shadow-red-900/5">
            <div className="od-float mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-red-100 text-red-500">
              <AlertTriangle size={30} />
            </div>
            <p className="font-bold text-red-500">{error}</p>
            <button
              onClick={() => dispatch(getMyBookingsThunk())}
              className="od-shine mt-5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : list.length === 0 ? (
          <div className="od-pop relative overflow-hidden rounded-3xl border-2 border-dashed border-orange-200 bg-white/90 px-5 py-20 text-center">
            <span className="od-float absolute left-[12%] top-[18%] text-4xl">
              🍔
            </span>
            <span className="od-float-2 absolute right-[14%] top-[24%] text-3xl">
              🍟
            </span>
            <span className="od-float-2 absolute bottom-[18%] left-[20%] text-3xl">
              🥤
            </span>
            <span className="od-float absolute bottom-[22%] right-[18%] text-4xl">
              🍰
            </span>

            <div className="od-float relative mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-xl shadow-orange-500/25">
              <ShoppingBag size={36} className="text-white" />
            </div>

            <h3 className="od-display relative text-2xl font-extrabold">
              No Orders Yet!
            </h3>
            <p className="relative mt-2 text-[#8a6a52]">
              Your delicious food orders will appear here.
            </p>

            <Link
              to="/product"
              className="od-shine group relative mt-7 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3.5 font-bold text-white shadow-xl shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 active:scale-95"
            >
              Browse Menu
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="od-pop rounded-3xl border-2 border-dashed border-orange-200 bg-white/90 px-5 py-14 text-center">
            <div className="od-float mx-auto mb-3 text-5xl">🍽️</div>
            <h3 className="od-display text-xl font-extrabold">
              No matching orders found
            </h3>
            <p className="mt-1 text-sm text-[#8a6a52]">
              {searchQuery
                ? `"${searchQuery}" se koi token ya food item match nahi hua.`
                : `Is filter (${filter}) mein koi order nahi mila.`}
            </p>
            <button
              onClick={resetAllFilters}
              className="mt-5 rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-sm font-bold text-orange-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white cursor-pointer"
            >
              Reset search & filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((booking, i) => (
              <OrdersCard key={booking._id} booking={booking} index={i} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
