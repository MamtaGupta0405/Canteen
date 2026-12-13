import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  UtensilsCrossed,
  Search,
  X,
  IndianRupee,
  Package,
  Layers,
  ArrowUpDown,
  SearchX,
  LayoutGrid,
  List,
  ArrowLeft,
  Home,
  ChevronRight,
  Plus,
  Sparkles,
} from "lucide-react";

import { getAllProductsThunk } from "../../Store/Product/ProductApi";
import { openCreatePopUp } from "../../Store/Product/ProductSlice";
import { ProductCard } from "./ProductCard";

const HOME_PATH = "/";

/* ============ HEAVY & SMOOTH ANIMATIONS ============ */
const styles = `
  @keyframes pdSlideDown {
    0%   { opacity: 0; transform: translateY(-40px) scale(.95); }
    70%  { opacity: 1; transform: translateY(4px) scale(1.005); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes pdSlideRight {
    0%   { opacity: 0; transform: translateX(-30px); }
    100% { opacity: 1; transform: translateX(0); }
  }
  @keyframes pdCardSpring {
    0%   { opacity: 0; transform: translateY(36px) scale(.92); }
    70%  { opacity: 1; transform: translateY(-4px) scale(1.015); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes pdDockIn {
    0%   { opacity: 0; transform: translateY(50px) scale(.75); }
    70%  { opacity: 1; transform: translateY(-5px) scale(1.03); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes pdShimmer {
    0%   { background-position: -700px 0; }
    100% { background-position: 700px 0; }
  }
  @keyframes pdFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-10px) rotate(5deg); }
  }
  @keyframes pdPop {
    0%   { transform: scale(.4) rotate(-20deg); opacity: 0; }
    70%  { transform: scale(1.18) rotate(5deg); opacity: 1; }
    100% { transform: scale(1) rotate(0deg); }
  }
  @keyframes pdGradient {
    0%, 100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
  }
  @keyframes pdBlob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(50px, -30px) scale(1.15); }
    66%      { transform: translate(-30px, 40px) scale(.9); }
  }
  @keyframes pdRing {
    0%   { transform: scale(1); opacity: .65; }
    100% { transform: scale(2.3); opacity: 0; }
  }
  @keyframes pdSweep {
    0%   { transform: translateX(-130%) skewX(-20deg); }
    100% { transform: translateX(330%) skewX(-20deg); }
  }
  @keyframes pdNudge {
    0%, 100% { transform: translateX(0); }
    50%      { transform: translateX(-5px); }
  }

  .pd-slide-down  { animation: pdSlideDown .75s cubic-bezier(.22, 1, .36, 1) both; }
  .pd-slide-right { animation: pdSlideRight .6s cubic-bezier(.22, 1, .36, 1) both; }
  .pd-card-spring { animation: pdCardSpring .65s cubic-bezier(.22, 1, .36, 1) both; }
  .pd-dock-in     { animation: pdDockIn .65s cubic-bezier(.22, 1, .36, 1) both; }
  .pd-float       { animation: pdFloat 3.6s ease-in-out infinite; }
  .pd-pop         { animation: pdPop .4s cubic-bezier(.22, 1, .36, 1) both; }
  .pd-blob        { animation: pdBlob 14s ease-in-out infinite; }
  .pd-ring        { animation: pdRing 2s ease-out infinite; }
  .pd-nudge       { animation: pdNudge 1.5s ease-in-out infinite; }
  .pd-gradient    { background-size: 200% 200%; animation: pdGradient 6s ease infinite; }

  .pd-skeleton {
    background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 40%, #f3f4f6 60%);
    background-size: 700px 100%;
    animation: pdShimmer 1.4s infinite linear;
  }

  .pd-shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent);
    transform: translateX(-130%) skewX(-20deg);
  }
  .pd-shine:hover::after { animation: pdSweep .85s ease; }

  .pd-shine-auto::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 30%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
    transform: translateX(-130%) skewX(-20deg);
    animation: pdSweep 4s ease-in-out infinite;
  }

  .pd-dots {
    background-image: radial-gradient(rgba(249,115,22,.2) 1px, transparent 1px);
    background-size: 26px 26px;
    mask-image: radial-gradient(ellipse at top, black 20%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at top, black 20%, transparent 70%);
  }

  .pd-scroll::-webkit-scrollbar { height: 5px; }
  .pd-scroll::-webkit-scrollbar-thumb { background: #fed7aa; border-radius: 999px; }
`;

/* ============ COUNT UP HOOK ============ */
const useCountUp = (target, duration = 950) => {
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
  { id: "default", label: "Default" },
  { id: "priceLow", label: "Price: Low to High" },
  { id: "priceHigh", label: "Price: High to Low" },
  { id: "prep", label: "Fastest Prep" },
  { id: "name", label: "Name: A to Z" },
];

const CATEGORY_EMOJI = {
  All: "🍽️",
  Breakfast: "🥞",
  Meals: "🍛",
  Snacks: "🍟",
  Beverages: "🥤",
  Desserts: "🍰",
  "Fast Food": "🍔",
};

export const Product = ({ showHeader = true }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, loading } = useSelector((state) => state.ProductReducer);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [view, setView] = useState("grid");

  useEffect(() => {
    dispatch(getAllProductsThunk());
  }, [dispatch]);

  const list = products || [];

  const categories = useMemo(
    () => ["All", ...new Set(list.map((p) => p.category).filter(Boolean))],
    [list],
  );

  const visibleProducts = useMemo(() => {
    const q = search.toLowerCase().trim();

    const filtered = list.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch =
        !q ||
        p.productName?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === "priceLow") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "priceHigh") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "prep")
      sorted.sort((a, b) => a.preparationTime - b.preparationTime);
    if (sortBy === "name")
      sorted.sort((a, b) =>
        (a.productName || "").localeCompare(b.productName || ""),
      );

    return sorted;
  }, [list, search, category, sortBy]);

  const avgPrice = list.length
    ? Math.round(
        list.reduce((s, p) => s + (Number(p.price) || 0), 0) / list.length,
      )
    : 0;

  const animatedTotal = useCountUp(list.length);
  const animatedCategories = useCountUp(Math.max(categories.length - 1, 0));
  const animatedAvg = useCountUp(avgPrice);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("default");
  };

  const hasFilters = search || category !== "All" || sortBy !== "default";

  const stats = [
    {
      icon: Package,
      label: "Products",
      value: animatedTotal,
      color: "from-orange-400 to-orange-600",
      blob: "bg-orange-200",
    },
    {
      icon: Layers,
      label: "Categories",
      value: animatedCategories,
      color: "from-sky-400 to-blue-600",
      blob: "bg-sky-200",
    },
    {
      icon: IndianRupee,
      label: "Avg Price",
      value: animatedAvg,
      color: "from-emerald-400 to-green-600",
      blob: "bg-emerald-200",
      rupee: true,
    },
  ];

  /* ============ HEADER BANNER (When standalone) ============ */
  const header = showHeader && (
    <header className="pd-slide-down relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 pd-gradient shadow-2xl shadow-orange-300/50 p-5 md:p-8 mb-8">
      <div className="pd-shine-auto pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" />

      <div className="relative">
        <div
          className="pd-slide-right flex items-center gap-3 mb-6"
          style={{ animationDelay: ".2s" }}
        >
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold hover:bg-white hover:text-orange-600 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back
          </button>

          <button
            onClick={() => navigate(HOME_PATH)}
            className="group flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold hover:bg-white hover:text-orange-600 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <Home
              size={17}
              className="group-hover:scale-125 transition-transform"
            />
            Home
          </button>

          <div className="hidden md:flex items-center gap-1.5 ml-2 text-xs font-semibold text-orange-100">
            <span>Home</span>
            <ChevronRight size={13} />
            <span className="text-white">Products</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-5">
            <div className="relative shrink-0">
              <div className="absolute inset-0 rounded-3xl bg-white pd-ring" />
              <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-3xl bg-white shadow-2xl shadow-orange-700/30 pd-float">
                <UtensilsCrossed size={32} className="text-orange-500" />
              </div>
            </div>

            <div className="text-white">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[11px] font-bold mb-2">
                <Sparkles size={12} />
                CANTEEN MENU
              </div>

              <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">
                Product Management
              </h1>

              <p className="text-sm text-orange-100 mt-1">
                Add, edit and organise everything on your menu.
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch(openCreatePopUp())}
            className="pd-shine group relative overflow-hidden shrink-0 flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white text-orange-600 text-sm font-black shadow-2xl hover:-translate-y-1 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
              <Plus size={17} strokeWidth={3} className="text-white" />
            </span>
            Create Product
          </button>
        </div>
      </div>
    </header>
  );

  /* ============ FLOATING DOCK (When standalone) ============ */
  const dock = showHeader && (
    <div
      className="pd-dock-in fixed bottom-5 left-5 z-30 flex items-center gap-2 p-2 rounded-2xl bg-white/90 backdrop-blur-xl border border-orange-100 shadow-2xl shadow-orange-300/50"
      style={{ animationDelay: ".8s" }}
    >
      <button
        onClick={() => navigate(-1)}
        title="Go Back"
        className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg shadow-orange-300 hover:-translate-y-1 active:scale-90 transition-all duration-300 cursor-pointer"
      >
        <ArrowLeft size={22} className="pd-nudge" />
      </button>

      <button
        onClick={() => navigate(HOME_PATH)}
        title="Go Home"
        className="group w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-100 hover:bg-gradient-to-br hover:from-orange-500 hover:to-red-500 hover:text-white hover:-translate-y-1 active:scale-90 transition-all duration-300 cursor-pointer"
      >
        <Home
          size={21}
          className="group-hover:scale-125 transition-transform"
        />
      </button>
    </div>
  );

  /* ============ LOADING SKELETON ============ */
  if (loading) {
    return (
      <div className="relative">
        <style>{styles}</style>

        {showHeader && (
          <div className="pd-skeleton h-48 w-full rounded-3xl mb-8" />
        )}

        <div className="grid grid-cols-3 gap-3 mb-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="pd-skeleton h-20 rounded-2xl" />
          ))}
        </div>

        <div className="pd-skeleton h-32 w-full rounded-3xl mb-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm"
            >
              <div className="pd-skeleton h-48 w-full" />
              <div className="p-5">
                <div className="pd-skeleton h-5 w-3/4 rounded-lg mb-3" />
                <div className="pd-skeleton h-3 w-full rounded-lg mb-2" />
                <div className="pd-skeleton h-3 w-2/3 rounded-lg mb-5" />
                <div className="pd-skeleton h-11 w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>

        {dock}
      </div>
    );
  }

  return (
    <div className="relative">
      <style>{styles}</style>

      {showHeader && (
        <>
          <div className="pointer-events-none fixed inset-x-0 top-0 h-[520px] pd-dots -z-10" />
          <div className="pointer-events-none fixed -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-orange-300/25 blur-3xl pd-blob -z-10" />
          <div
            className="pointer-events-none fixed top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-amber-300/25 blur-3xl pd-blob -z-10"
            style={{ animationDelay: "4s" }}
          />
        </>
      )}

      {header}

      {/* ================= ANIMATED STATS ================= */}
      {list.length > 0 && (
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="pd-card-spring group relative overflow-hidden flex items-center gap-3 md:gap-4 bg-white border border-gray-100 rounded-2xl p-3.5 md:p-5 shadow-md shadow-orange-100/50 hover:shadow-xl hover:shadow-orange-200/70 hover:-translate-y-1.5 transition-all duration-300"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                <div
                  className={`absolute -right-8 -top-8 w-28 h-28 rounded-full ${s.blob} opacity-45 blur-2xl group-hover:opacity-90 group-hover:scale-150 transition-all duration-500`}
                />

                <div
                  className={`relative w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-md group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={20} className="text-white" />
                </div>

                <div className="relative min-w-0">
                  <p className="text-[10px] md:text-[11px] font-bold text-gray-400 uppercase tracking-wider truncate">
                    {s.label}
                  </p>
                  <p className="text-lg md:text-3xl font-black text-gray-800 leading-tight tabular-nums">
                    {s.rupee && "₹"}
                    {s.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= ANIMATED TOOLBAR ================= */}
      {list.length > 0 && (
        <div
          className="pd-card-spring bg-white/95 backdrop-blur border border-gray-100 rounded-3xl shadow-md shadow-orange-100/50 p-4 md:p-5 mb-7 space-y-4"
          style={{ animationDelay: ".28s" }}
        >
          <div className="flex flex-col md:flex-row gap-3">
            {/* SEARCH */}
            <div className="relative flex-1 group">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-300"
              />

              <input
                type="text"
                placeholder="Search by name, description or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-11 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 focus:shadow-lg focus:shadow-orange-100"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="pd-pop absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-orange-500 hover:text-white hover:rotate-90 transition-all cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* SORT */}
            <div className="relative group md:w-56">
              <ArrowUpDown
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 pointer-events-none transition-colors"
              />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-700 outline-none cursor-pointer transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* VIEW TOGGLE WITH SLIDING PILL */}
            <div className="relative flex items-center bg-gray-100 p-1 rounded-2xl w-fit">
              <div
                className={`absolute top-1 bottom-1 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-200 transition-all duration-300 ease-out ${
                  view === "grid" ? "left-1" : "left-[44px]"
                }`}
              />
              {[
                { id: "grid", icon: LayoutGrid },
                { id: "list", icon: List },
              ].map((v) => {
                const Icon = v.icon;
                return (
                  <button
                    key={v.id}
                    onClick={() => setView(v.id)}
                    title={v.id === "grid" ? "Grid view" : "List view"}
                    className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 active:scale-90 cursor-pointer ${
                      view === v.id
                        ? "text-white scale-105"
                        : "text-gray-500 hover:text-orange-600"
                    }`}
                  >
                    <Icon size={17} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* CATEGORY PILLS */}
          <div className="pd-scroll flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = category === cat;
              const count =
                cat === "All"
                  ? list.length
                  : list.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`group shrink-0 flex items-center gap-2 pl-3 pr-3.5 py-2 rounded-full text-xs font-bold border transition-all duration-300 active:scale-95 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-orange-500 to-red-500 border-transparent text-white shadow-lg shadow-orange-200 -translate-y-0.5 scale-[1.03]"
                      : "bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 hover:-translate-y-0.5"
                  }`}
                >
                  <span className="text-sm leading-none group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                    {CATEGORY_EMOJI[cat] || "🍴"}
                  </span>
                  {cat}
                  <span
                    className={`min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full text-[10px] font-black transition-transform group-hover:scale-110 ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* RESULT COUNT */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <p>
              Showing{" "}
              <span className="font-black text-gray-800">
                {visibleProducts.length}
              </span>{" "}
              of <span className="font-black text-gray-800">{list.length}</span>{" "}
              products
            </p>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="font-bold text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* ================= PRODUCTS WITH STAGGERED SPRING ================= */}
      {visibleProducts.length > 0 ? (
        <div
          key={`${view}-${category}-${sortBy}`}
          className={
            view === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {visibleProducts.map((product, index) => (
            <div
              key={product._id}
              className="pd-card-spring h-full"
              style={{ animationDelay: `${Math.min(index, 12) * 0.065}s` }}
            >
              <ProductCard product={product} view={view} />
            </div>
          ))}
        </div>
      ) : list.length > 0 ? (
        /* NO MATCH STATE */
        <div className="pd-card-spring relative overflow-hidden bg-white border border-gray-100 rounded-3xl py-20 px-5 text-center shadow-lg shadow-orange-100/50">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-orange-200/40 blur-3xl rounded-full" />

          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-100 to-orange-50 border border-orange-200 flex items-center justify-center mx-auto mb-6 pd-float">
              <SearchX size={40} className="text-orange-500" />
            </div>

            <h3 className="text-xl font-black text-gray-800">
              No Matching Products
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Try a different keyword or change the category.
            </p>

            <button
              onClick={clearFilters}
              className="pd-shine relative overflow-hidden mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold shadow-lg shadow-orange-200 hover:-translate-y-1 active:scale-95 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        /* EMPTY MENU STATE */
        <div className="pd-card-spring relative overflow-hidden bg-white border border-gray-100 rounded-3xl py-20 px-5 text-center shadow-lg shadow-orange-100/50">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-orange-200/40 blur-3xl rounded-full" />

          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-100 to-orange-50 border border-orange-200 flex items-center justify-center mx-auto mb-6 pd-float">
              <UtensilsCrossed size={40} className="text-orange-500" />
            </div>

            <h3 className="text-xl font-black text-gray-800">
              No Products Found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Your menu is empty. Add your first product to get started.
            </p>
          </div>
        </div>
      )}

      {dock}
    </div>
  );
};
