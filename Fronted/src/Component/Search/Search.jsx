import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { HeroProductCard } from "../Hero/HeroProductCard";
import { searchProductsThunk } from "../../Store/Product/ProductApi";

const SORT_OPTIONS = [
  { value: "relevance", label: "Most Relevant" },
  { value: "popular", label: "Most Popular" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "prep_time", label: "Fastest Preparation" },
  { value: "newest", label: "Newest First" },
];

const PREP_OPTIONS = [10, 15, 20, 30];

export const Search = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const {
    searchLoading,
    searchQuery,
    searchTotal,
    searchResults,
    fallbackProducts,
    searchPagination,
    searchFilters,
    searchError,
  } = useSelector((state) => state.ProductReducer);

  // ---------- URL se values ----------
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";
  const maxPrepTime = params.get("maxPrepTime") || "";
  const sort = params.get("sort") || "relevance";
  const match = params.get("match") || "any";
  const page = Number(params.get("page")) || 1;

  const selectedCats = category ? category.split(",").filter(Boolean) : [];

  // ---------- Local state ----------
  const [minInput, setMinInput] = useState(minPrice);
  const [maxInput, setMaxInput] = useState(maxPrice);
  const [showFilters, setShowFilters] = useState(false);
  const [catOptions, setCatOptions] = useState([]);

  useEffect(() => {
    setMinInput(minPrice);
    setMaxInput(maxPrice);
  }, [minPrice, maxPrice]);

  // ---------- URL badle to search chalao ----------
  useEffect(() => {
    dispatch(
      searchProductsThunk({
        q,
        category,
        minPrice,
        maxPrice,
        maxPrepTime,
        sort,
        match,
        page,
        limit: 12,
      }),
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [dispatch, params]); // eslint-disable-line react-hooks/exhaustive-deps

  // Category list tabhi save karo jab category filter na laga ho
  useEffect(() => {
    if (!category && searchFilters?.categories) {
      setCatOptions(searchFilters.categories);
    }
  }, [searchFilters, category]);

  // Drawer khula ho to background scroll band
  useEffect(() => {
    document.body.style.overflow = showFilters ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showFilters]);

  // ---------- Helpers ----------
  const updateParams = (updates, resetPage = true) => {
    const next = new URLSearchParams(params);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    if (resetPage) next.delete("page");
    setParams(next);
  };

  const isCatSelected = (name) =>
    selectedCats.some((c) => c.toLowerCase() === String(name).toLowerCase());

  const toggleCategory = (name) => {
    const list = isCatSelected(name)
      ? selectedCats.filter(
          (c) => c.toLowerCase() !== String(name).toLowerCase(),
        )
      : [...selectedCats, name];
    updateParams({ category: list.join(",") });
  };

  const applyPrice = () => {
    let min = minInput;
    let max = maxInput;
    if (min !== "" && max !== "" && Number(min) > Number(max)) {
      [min, max] = [max, min];
    }
    updateParams({ minPrice: min, maxPrice: max });
    setShowFilters(false);
  };

  const clearAll = () => {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    setParams(next);
    setShowFilters(false);
  };

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const drawerFilterCount =
    (minPrice || maxPrice ? 1 : 0) +
    (maxPrepTime ? 1 : 0) +
    (match === "all" ? 1 : 0);

  const hasActiveFilters = selectedCats.length > 0 || drawerFilterCount > 0;
  const totalPages = searchPagination?.totalPages || 0;

  const pageNumbers = (() => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    let start = Math.max(page - 2, 1);
    const end = Math.min(start + 4, totalPages);
    start = Math.max(end - 4, 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  })();

  // ---------- UI pieces (functions, components nahi -> input focus safe) ----------
  const renderCards = (list) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((product, i) => (
        <div
          key={product._id}
          className="sb-card"
          style={{ "--d": `${Math.min(i, 11) * 60}ms` }}
        >
          <HeroProductCard product={product} />
        </div>
      ))}
    </div>
  );

  const renderSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl overflow-hidden border border-orange-100"
        >
          <div className="sb-shimmer h-52" />
          <div className="p-5 space-y-3">
            <div className="sb-shimmer h-5 w-2/3 rounded-lg" />
            <div className="sb-shimmer h-7 w-1/3 rounded-lg" />
            <div className="sb-shimmer h-10 w-full rounded-lg" />
            <div className="flex gap-3 pt-2">
              <div className="sb-shimmer h-11 flex-1 rounded-xl" />
              <div className="sb-shimmer h-11 flex-1 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPagination = () =>
    totalPages > 1 && (
      <div className="flex justify-center mt-14">
        <div className="inline-flex items-center gap-1.5 bg-white border border-orange-100 shadow-lg shadow-orange-900/5 rounded-full p-1.5">
          <button
            type="button"
            disabled={!searchPagination?.hasPrev}
            onClick={() => updateParams({ page: page - 1 }, false)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4a2a14] hover:bg-orange-50 hover:text-orange-600 transition disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft size={20} />
          </button>

          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => updateParams({ page: n }, false)}
              className={`min-w-10 h-10 px-2 rounded-full text-sm font-bold transition-all ${
                n === page
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                  : "text-[#4a2a14] hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              {n}
            </button>
          ))}

          <button
            type="button"
            disabled={!searchPagination?.hasNext}
            onClick={() => updateParams({ page: page + 1 }, false)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4a2a14] hover:bg-orange-50 hover:text-orange-600 transition disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );

  const renderEmpty = () => (
    <div>
      <div className="sb-up relative overflow-hidden bg-white rounded-[28px] border border-orange-100 px-6 py-16 text-center">
        <div className="sb-dots absolute inset-0 opacity-60" />

        <div className="relative">
          <div className="relative w-24 h-24 mx-auto">
            <div className="sb-pulse-ring absolute inset-0 rounded-full border-2 border-orange-300" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 grid place-items-center">
              <SearchX size={40} className="sb-float text-orange-500" />
            </div>
          </div>

          <h2 className="sb-display mt-6 text-3xl font-extrabold">
            Oops! Nothing found
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#8a6a52] max-w-md mx-auto leading-relaxed">
            {searchQuery || q
              ? `We couldn't find anything for "${searchQuery || q}". Try a different word or remove some filters.`
              : "Nothing matches your filters right now."}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-7 px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {fallbackProducts?.length > 0 && (
        <div className="mt-14">
          <h3 className="sb-display flex items-center gap-3 text-2xl font-extrabold mb-6">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100">
              <Flame size={21} className="text-orange-500" />
            </span>
            Popular right now
          </h3>
          {renderCards(fallbackProducts)}
        </div>
      )}
    </div>
  );

  const inputCls =
    "w-full pl-8 pr-3 py-3 text-sm bg-white rounded-xl outline-none border border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition";

  const renderDrawer = () => (
    <div className="fixed inset-0 z-[70]">
      <div
        className="sb-fade absolute inset-0 bg-[#2b1608]/50 backdrop-blur-sm"
        onClick={() => setShowFilters(false)}
      />

      <div className="sb-slide absolute right-0 top-0 h-full w-full max-w-sm bg-[#fffaf5] shadow-2xl flex flex-col">
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-orange-100">
          <h3 className="sb-display flex items-center gap-2.5 text-xl font-extrabold">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-orange-100 text-orange-600">
              <SlidersHorizontal size={18} />
            </span>
            Filters
          </h3>
          <button
            type="button"
            onClick={() => setShowFilters(false)}
            className="w-9 h-9 rounded-full bg-orange-50 hover:bg-orange-100 text-[#4a2a14] hover:rotate-90 flex items-center justify-center transition-all duration-300"
            aria-label="Close filters"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* PRICE */}
          <div>
            <h4 className="text-sm font-extrabold mb-3">Price Range</h4>
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-400 text-sm font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder={searchFilters?.priceRange?.min ?? "Min"}
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  className={inputCls}
                />
              </div>
              <span className="text-orange-300 font-bold">—</span>
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-400 text-sm font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder={searchFilters?.priceRange?.max ?? "Max"}
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* PREP TIME */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-extrabold mb-3">
              <Clock size={16} className="text-orange-500" />
              Ready In
            </h4>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => updateParams({ maxPrepTime: "" })}
                className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                  !maxPrepTime
                    ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25"
                    : "bg-white text-[#4a2a14] border-orange-100 hover:border-orange-400"
                }`}
              >
                Any
              </button>
              {PREP_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateParams({ maxPrepTime: m })}
                  className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                    Number(maxPrepTime) === m
                      ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25"
                      : "bg-white text-[#4a2a14] border-orange-100 hover:border-orange-400"
                  }`}
                >
                  ≤ {m} min
                </button>
              ))}
            </div>
          </div>

          {/* MATCH MODE */}
          {q.trim().includes(" ") && (
            <label className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-orange-100 hover:border-orange-300 cursor-pointer transition">
              <div>
                <p className="text-sm font-extrabold">Match all words</p>
                <p className="text-xs text-[#8a6a52] mt-0.5">
                  Show items containing every word
                </p>
              </div>
              <input
                type="checkbox"
                checked={match === "all"}
                onChange={(e) =>
                  updateParams({ match: e.target.checked ? "all" : "" })
                }
                className="w-5 h-5 accent-orange-500 shrink-0"
              />
            </label>
          )}
        </div>

        {/* Drawer footer */}
        <div className="p-5 border-t border-orange-100 bg-white flex gap-3">
          <button
            type="button"
            onClick={clearAll}
            className="flex-1 py-3.5 rounded-xl border border-orange-200 text-sm font-bold text-[#4a2a14] hover:bg-orange-50 transition"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={applyPrice}
            className="flex-[1.5] py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/30 active:scale-[0.98] transition"
          >
            Show {searchTotal} items
          </button>
        </div>
      </div>
    </div>
  );

  const chipCls =
    "sb-pop flex items-center gap-1.5 pl-3.5 pr-2.5 py-1.5 rounded-full bg-white border border-orange-200 text-orange-700 text-xs font-bold hover:bg-orange-50 hover:border-orange-400 transition";

  // ================= RENDER =================
  return (
    <div className="sb-body relative min-h-screen overflow-x-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .sb-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .sb-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .sb-up { opacity: 0; animation: sbUp .7s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        .sb-card { opacity: 0; animation: sbUp .6s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes sbUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }

        .sb-pop { animation: sbPop .35s cubic-bezier(.3,1.5,.5,1) both; }
        @keyframes sbPop { from { opacity: 0; transform: scale(.7); } to { opacity: 1; transform: none; } }

        .sb-fade { animation: sbFade .3s ease both; }
        @keyframes sbFade { from { opacity: 0; } to { opacity: 1; } }

        .sb-slide { animation: sbSlide .4s cubic-bezier(.2,.8,.2,1) both; }
        @keyframes sbSlide { from { transform: translateX(100%); } to { transform: none; } }

        .sb-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: sbGradient 6s linear infinite;
        }
        @keyframes sbGradient { to { background-position: 250% 0; } }

        .sb-float { animation: sbFloat 5s ease-in-out infinite; }
        @keyframes sbFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

        .sb-pulse-ring { animation: sbPulse 2.6s ease-out infinite; }
        @keyframes sbPulse { 0% { transform: scale(.9); opacity: .6; } 100% { transform: scale(1.4); opacity: 0; } }

        .sb-shimmer {
          background: linear-gradient(100deg, #ffedd8 30%, #fff8ef 50%, #ffedd8 70%);
          background-size: 250% 100%;
          animation: sbShimmer 1.4s linear infinite;
        }
        @keyframes sbShimmer { to { background-position: -250% 0; } }

        .sb-dots {
          background-image: radial-gradient(rgba(251,146,60,.2) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        .sb-noscroll { scrollbar-width: none; }
        .sb-noscroll::-webkit-scrollbar { display: none; }

        @media (prefers-reduced-motion: reduce) {
          .sb-up, .sb-card, .sb-pop, .sb-fade, .sb-slide { animation: none; opacity: 1; transform: none; }
          .sb-gradient-text, .sb-float, .sb-pulse-ring, .sb-shimmer { animation: none; }
        }
      `}</style>

      {/* soft background glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-orange-100/70 to-transparent" />
      <div className="sb-dots pointer-events-none absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        {/* ===== HEADER ===== */}
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            style={{ "--d": "0ms" }}
            className="sb-up shrink-0 grid place-items-center w-11 h-11 rounded-full bg-white border border-orange-100 text-[#4a2a14] shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:-translate-x-0.5 transition-all"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="min-w-0 flex-1">
            <p
              style={{ "--d": "80ms" }}
              className="sb-up text-xs font-bold tracking-wider uppercase text-orange-600"
            >
              {q ? "Search results for" : "Browse our menu"}
            </p>

            <h1
              style={{ "--d": "160ms" }}
              className="sb-up sb-display mt-1 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words"
            >
              {q ? (
                <span className="sb-gradient-text">&ldquo;{q}&rdquo;</span>
              ) : (
                <>
                  All <span className="sb-gradient-text">Food Items</span>
                </>
              )}
            </h1>

            {!searchLoading && (
              <p
                style={{ "--d": "240ms" }}
                className="sb-up mt-2 flex items-center gap-2 text-sm font-semibold text-[#8a6a52]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-70 animate-ping motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                {searchTotal} {searchTotal === 1 ? "item" : "items"} found
              </p>
            )}
          </div>
        </div>

        {/* ===== TOOLBAR ===== */}
        <div
          style={{ "--d": "300ms" }}
          className="sb-up mt-7 bg-white rounded-2xl border border-orange-100 shadow-lg shadow-orange-900/5 p-3 sm:p-3.5"
        >
          <div className="flex items-center gap-3">
            {/* Category pills (swipe) */}
            <div className="sb-noscroll flex-1 min-w-0 flex items-center gap-2 overflow-x-auto py-0.5">
              <button
                type="button"
                onClick={() => updateParams({ category: "" })}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-bold border transition-all duration-300 ${
                  selectedCats.length === 0
                    ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25"
                    : "bg-[#fff6ec] text-[#4a2a14] border-transparent hover:border-orange-300 hover:text-orange-700"
                }`}
              >
                All
              </button>

              {catOptions.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleCategory(c.name)}
                  className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border capitalize transition-all duration-300 ${
                    isCatSelected(c.name)
                      ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25"
                      : "bg-[#fff6ec] text-[#4a2a14] border-transparent hover:border-orange-300 hover:text-orange-700"
                  }`}
                >
                  {c.name}
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      isCatSelected(c.name)
                        ? "bg-white/25 text-white"
                        : "bg-white text-orange-600"
                    }`}
                  >
                    {c.count}
                  </span>
                </button>
              ))}
            </div>

            <span className="hidden sm:block w-px h-7 bg-orange-100 shrink-0" />

            {/* Sort */}
            <div className="relative shrink-0 hidden sm:block">
              <ArrowUpDown
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none"
              />
              <select
                value={sort}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="appearance-none pl-9 pr-4 py-2 rounded-full bg-[#fff6ec] border border-transparent hover:border-orange-300 text-sm font-bold text-[#4a2a14] outline-none focus:ring-4 focus:ring-orange-100 cursor-pointer transition"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Filters button */}
            <button
              type="button"
              onClick={() => setShowFilters(true)}
              className="shrink-0 relative flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#2b1608] hover:bg-[#432410] active:scale-95 text-white text-sm font-bold transition-all"
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
              {drawerFilterCount > 0 && (
                <span className="sb-pop absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-orange-500 border-2 border-white text-[11px] font-extrabold flex items-center justify-center">
                  {drawerFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile sort */}
          <div className="sm:hidden relative mt-3">
            <ArrowUpDown
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none"
            />
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="w-full appearance-none pl-9 pr-4 py-2.5 rounded-full bg-[#fff6ec] text-sm font-bold text-[#4a2a14] outline-none"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  Sort: {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ===== ACTIVE FILTER CHIPS ===== */}
        {(minPrice || maxPrice || maxPrepTime || match === "all") && (
          <div className="flex flex-wrap items-center gap-2 mt-5">
            <span className="text-xs font-bold text-[#8a6a52] uppercase tracking-wide">
              Active:
            </span>

            {(minPrice || maxPrice) && (
              <button
                type="button"
                onClick={() => updateParams({ minPrice: "", maxPrice: "" })}
                className={chipCls}
              >
                ₹{minPrice || 0} - {maxPrice ? `₹${maxPrice}` : "Any"}
                <X size={14} />
              </button>
            )}
            {maxPrepTime && (
              <button
                type="button"
                onClick={() => updateParams({ maxPrepTime: "" })}
                className={chipCls}
              >
                ≤ {maxPrepTime} min
                <X size={14} />
              </button>
            )}
            {match === "all" && (
              <button
                type="button"
                onClick={() => updateParams({ match: "" })}
                className={chipCls}
              >
                Match all words
                <X size={14} />
              </button>
            )}

            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-bold text-[#8a6a52] hover:text-orange-600 underline underline-offset-2 ml-1 transition"
            >
              Clear all
            </button>
          </div>
        )}

        {/* ===== RESULTS ===== */}
        <div className="mt-8">
          {searchLoading ? (
            renderSkeleton()
          ) : searchError ? (
            <div className="sb-up bg-white rounded-3xl border border-red-100 p-12 text-center">
              <p className="text-red-500 font-bold">{searchError}</p>
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams(params))}
                className="mt-5 px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/30 transition"
              >
                Try again
              </button>
            </div>
          ) : searchResults.length > 0 ? (
            <>
              {renderCards(searchResults)}
              {renderPagination()}
            </>
          ) : (
            renderEmpty()
          )}
        </div>
      </div>

      {showFilters && renderDrawer()}
    </div>
  );
};
