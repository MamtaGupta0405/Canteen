import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Search,
  ShoppingBag,
  ArrowLeft,
  X,
  IndianRupee,
  PackageCheck,
  Clock,
  History,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { getConfirmedBookingsThunk } from "../../../Store/CanteenOwner/ManageOrder/ManageOrderApi";
import { ManageOrderCard } from "./ManageOrderCard";

/* ============ GLOBAL STYLES + ANIMATIONS (also used by the card) ============ */
const styles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px) scale(.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes floatY {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50%     { transform: translateY(-8px) rotate(3deg); }
  }
  @keyframes blob {
    0%,100% { transform: translate(0,0) scale(1); }
    33%     { transform: translate(50px,-30px) scale(1.12); }
    66%     { transform: translate(-35px,40px) scale(.92); }
  }
  @keyframes ring {
    0%   { transform: scale(1); opacity: .55; }
    100% { transform: scale(2.2); opacity: 0; }
  }
  @keyframes shimmer {
    0%   { background-position: -700px 0; }
    100% { background-position: 700px 0; }
  }
  @keyframes sweep {
    0%   { transform: translateX(-120%) skewX(-20deg); }
    100% { transform: translateX(300%) skewX(-20deg); }
  }
  @keyframes gradientMove {
    0%,100% { background-position: 0% 50%; }
    50%     { background-position: 100% 50%; }
  }
  @keyframes pop {
    0%   { transform: scale(.5); opacity: 0; }
    70%  { transform: scale(1.12); opacity: 1; }
    100% { transform: scale(1); }
  }

  .a-fade-up   { animation: fadeUp .65s cubic-bezier(.2,.8,.2,1) both; }
  .a-fade-down { animation: fadeDown .55s ease-out both; }
  .a-float     { animation: floatY 4s ease-in-out infinite; }
  .a-blob      { animation: blob 14s ease-in-out infinite; }
  .a-ring      { animation: ring 2s ease-out infinite; }
  .a-pop       { animation: pop .4s ease-out both; }
  .a-gradient  { background-size: 200% 200%; animation: gradientMove 6s ease infinite; }

  .skeleton {
    background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 40%, #f3f4f6 60%);
    background-size: 700px 100%;
    animation: shimmer 1.4s infinite linear;
  }

  /* Mouse follow spotlight */
  .spotlight { position: relative; }
  .spotlight::before {
    content: "";
    position: absolute; inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background: radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(249,115,22,.09), transparent 45%);
    opacity: 0;
    transition: opacity .4s;
    z-index: 1;
  }
  .spotlight:hover::before { opacity: 1; }

  /* Button shine */
  .shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
    transform: translateX(-120%) skewX(-20deg);
  }
  .shine:hover::after { animation: sweep .9s ease; }

  .dot-bg {
    background-image: radial-gradient(rgba(249,115,22,.18) 1px, transparent 1px);
    background-size: 26px 26px;
    mask-image: radial-gradient(ellipse at top, black 20%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at top, black 20%, transparent 70%);
  }
`;

/* ============ COUNT UP HOOK ============ */
const useCountUp = (target, duration = 900) => {
  const [value, setValue] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const from = prev.current;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = target;
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
};

const SORT_OPTIONS = [
  { id: "newest", label: "Newest", icon: Clock },
  { id: "oldest", label: "Oldest", icon: History },
  { id: "amount", label: "Highest Amount", icon: TrendingUp },
];

export const ManageOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const {
    bookings = [],
    totalBookings = 0,
    loading,
  } = useSelector((state) => state.ManageOrderReducer);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // FETCH CONFIRMED BOOKINGS
  useEffect(() => {
    dispatch(getConfirmedBookingsThunk());
  }, [dispatch]);

  // Press "/" to focus search
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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

  // SORT
  const sortedBookings = [...filteredBookings].sort((a, b) => {
    if (sortBy === "amount")
      return (Number(b.totalAmount) || 0) - (Number(a.totalAmount) || 0);
    const da = new Date(a.createdAt || 0).getTime();
    const db = new Date(b.createdAt || 0).getTime();
    return sortBy === "oldest" ? da - db : db - da;
  });

  const totalRevenue = filteredBookings.reduce(
    (sum, b) => sum + (Number(b.totalAmount) || 0),
    0,
  );

  const totalItems = filteredBookings.reduce(
    (sum, b) =>
      sum +
      (b.products?.reduce((s, p) => s + (Number(p.quantity) || 0), 0) || 0),
    0,
  );

  const animatedOrders = useCountUp(filteredBookings.length);
  const animatedRevenue = useCountUp(totalRevenue);
  const animatedItems = useCountUp(totalItems);

  const stats = [
    {
      label: "Showing Orders",
      value: animatedOrders,
      icon: ShoppingBag,
      iconBg: "from-orange-400 to-orange-600",
      blob: "bg-orange-200",
      shadow: "shadow-orange-200",
    },
    {
      label: "Total Items",
      value: animatedItems,
      icon: PackageCheck,
      iconBg: "from-sky-400 to-blue-600",
      blob: "bg-sky-200",
      shadow: "shadow-sky-200",
    },
    {
      label: "Total Amount",
      value: animatedRevenue,
      icon: Wallet,
      iconBg: "from-emerald-400 to-green-600",
      blob: "bg-emerald-200",
      shadow: "shadow-emerald-200",
      rupee: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 text-gray-800 relative overflow-hidden">
      <style>{styles}</style>

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] dot-bg" />
      <div className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-orange-300/30 blur-3xl a-blob" />
      <div
        className="pointer-events-none absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-amber-300/30 blur-3xl a-blob"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-rose-200/30 blur-3xl a-blob"
        style={{ animationDelay: "8s" }}
      />

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/75 backdrop-blur-xl border-b border-orange-100 shadow-[0_4px_30px_rgba(249,115,22,0.07)] a-fade-down">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* LEFT */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                title="Go Back"
                className="group w-11 h-11 flex items-center justify-center rounded-2xl bg-white border border-gray-200 text-gray-600 shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-lg hover:shadow-orange-200 active:scale-90 transition-all duration-300"
              >
                <ArrowLeft
                  size={20}
                  className="group-hover:-translate-x-1 transition-transform"
                />
              </button>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-orange-400 a-ring" />
                  <div className="relative w-12 h-12 flex items-center justify-center bg-gradient-to-br from-orange-400 via-orange-500 to-red-500 rounded-2xl shadow-lg shadow-orange-300/60 a-float">
                    <ShoppingBag size={22} className="text-white" />
                  </div>
                </div>

                <div>
                  <h1 className="text-lg md:text-xl font-black tracking-tight text-gray-800">
                    Manage{" "}
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                      Orders
                    </span>
                  </h1>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Manage your canteen bookings
                  </p>
                </div>
              </div>
            </div>

            {/* SEARCH */}
            <div className="relative w-full sm:w-80 md:w-96 group">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
              />

              <input
                ref={searchRef}
                type="text"
                placeholder="Search token, customer, product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-12 py-3 bg-white border border-gray-200 rounded-2xl text-sm text-gray-700 placeholder:text-gray-400 outline-none shadow-sm transition-all duration-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 focus:shadow-lg focus:shadow-orange-100"
              />

              {search ? (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-orange-500 hover:text-white transition a-pop"
                >
                  <X size={14} />
                </button>
              ) : (
                <kbd className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center rounded-md bg-gray-100 border border-gray-200 text-[11px] text-gray-500 font-bold">
                  /
                </kbd>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ================= MAIN ================= */}
      <main className="relative max-w-[1500px] mx-auto px-4 md:px-8 py-8">
        {/* HERO */}
        <div className="a-fade-up mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200 text-orange-600 text-[11px] font-bold mb-4 shadow-sm">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-orange-400 a-ring" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-orange-500" />
            </span>
            LIVE · {totalBookings} confirmed bookings
          </div>

          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-gray-800">
            Confirmed{" "}
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 bg-clip-text text-transparent a-gradient">
              Orders
            </span>
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Tap "Complete Order" as soon as the customer's order is ready.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="a-fade-up group relative overflow-hidden rounded-3xl p-6 bg-white/90 backdrop-blur border border-gray-100 shadow-lg shadow-orange-100/50 hover:shadow-2xl hover:shadow-orange-200/60 hover:-translate-y-1.5 transition-all duration-500"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                <div
                  className={`absolute -right-10 -top-10 w-36 h-36 rounded-full ${s.blob} opacity-50 blur-2xl group-hover:opacity-80 group-hover:scale-125 transition-all duration-500`}
                />

                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      {s.label}
                    </p>
                    <h3 className="text-4xl font-black mt-2 flex items-center tabular-nums text-gray-800">
                      {s.rupee && <IndianRupee size={30} strokeWidth={3} />}
                      {s.value}
                    </h3>
                  </div>

                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.iconBg} flex items-center justify-center shadow-lg ${s.shadow} group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={26} className="text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* SORT CHIPS */}
        <div
          className="a-fade-up flex flex-wrap items-center gap-2 mb-6"
          style={{ animationDelay: ".3s" }}
        >
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mr-1">
            Sort by
          </span>

          {SORT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = sortBy === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSortBy(opt.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 active:scale-95 ${
                  active
                    ? "bg-gradient-to-r from-orange-500 to-red-500 border-transparent text-white shadow-lg shadow-orange-200"
                    : "bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                <Icon size={13} />
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* ================= LIST ================= */}
        {loading ? (
          <div className="flex flex-col gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm"
              >
                <div className="skeleton h-6 w-44 rounded-lg mb-6" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-3 space-y-3">
                    <div className="skeleton h-10 w-full rounded-xl" />
                    <div className="skeleton h-9 w-full rounded-xl" />
                    <div className="skeleton h-9 w-full rounded-xl" />
                  </div>
                  <div className="lg:col-span-6 space-y-3">
                    <div className="skeleton h-[72px] w-full rounded-2xl" />
                    <div className="skeleton h-[72px] w-full rounded-2xl" />
                  </div>
                  <div className="lg:col-span-3 space-y-3">
                    <div className="skeleton h-28 w-full rounded-2xl" />
                    <div className="skeleton h-12 w-full rounded-2xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : sortedBookings.length > 0 ? (
          <div className="flex flex-col gap-6">
            {sortedBookings.map((booking, index) => (
              <ManageOrderCard
                key={booking._id}
                booking={booking}
                index={index}
              />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="a-fade-up relative overflow-hidden bg-white/90 backdrop-blur border border-gray-100 rounded-3xl py-24 px-5 text-center shadow-lg shadow-orange-100/50">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-orange-200/40 blur-3xl rounded-full" />

            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-100 to-orange-50 border border-orange-200 flex items-center justify-center mx-auto mb-6 a-float">
                <ShoppingBag size={40} className="text-orange-500" />
              </div>

              <h3 className="text-xl font-black text-gray-800">
                No Orders Found
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {search
                  ? "Try searching with another keyword."
                  : "There are no confirmed bookings right now."}
              </p>

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="relative overflow-hidden shine mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold shadow-lg shadow-orange-200 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
