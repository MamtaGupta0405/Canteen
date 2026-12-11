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
  Sparkles,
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
      ? selectedCats.filter((c) => c.toLowerCase() !== String(name).toLowerCase())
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
    (minPrice || maxPrice ? 1 : 0) + (maxPrepTime ? 1 : 0) + (match === "all" ? 1 : 0);

  const hasActiveFilters = selectedCats.length > 0 || drawerFilterCount > 0;
  const totalPages = searchPagination?.totalPages || 0;

  const pageNumbers = (() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    let start = Math.max(page - 2, 1);
    const end = Math.min(start + 4, totalPages);
    start = Math.max(end - 4, 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  })();

  // ---------- UI pieces (functions, components nahi -> input focus safe) ----------
  const renderSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-sm animate-pulse"
        >
          <div className="h-52 bg-gradient-to-br from-orange-100 to-amber-50" />
          <div className="p-5 space-y-3">
            <div className="h-5 w-2/3 bg-gray-100 rounded-lg" />
            <div className="h-7 w-1/3 bg-orange-100 rounded-lg" />
            <div className="h-10 w-full bg-gray-100 rounded-lg" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 flex-1 bg-gray-100 rounded-xl" />
              <div className="h-11 flex-1 bg-orange-100 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPagination = () =>
    totalPages > 1 && (
      <div className="flex justify-center mt-12">
        <div className="inline-flex items-center gap-1.5 bg-white border border-orange-100 shadow-md shadow-orange-100/50 rounded-full p-1.5">
          <button
            type="button"
            disabled={!searchPagination?.hasPrev}
            onClick={() => updateParams({ page: page - 1 }, false)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft size={20} />
          </button>

          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => updateParams({ page: n }, false)}
              className={`min-w-10 h-10 px-2 rounded-full text-sm font-bold transition ${
                n === page
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200"
                  : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              {n}
            </button>
          ))}

          <button
            type="button"
            disabled={!searchPagination?.hasNext}
            onClick={() => updateParams({ page: page + 1 }, false)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );

  const renderEmpty = () => (
    <div>
      <div className="relative overflow-hidden bg-white rounded-3xl border border-orange-100 shadow-sm px-6 py-14 text-center">
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-orange-100/60" />
        <div className="absolute -bottom-20 -right-12 w-56 h-56 rounded-full bg-amber-100/60" />

        <div className="relative">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center shadow-inner">
            <SearchX size={42} className="text-orange-500" />
          </div>

          <h2 className="mt-6 text-2xl font-extrabold text-gray-900">
            Oops! Nothing found
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            {searchQuery || q
              ? `We couldn't find anything for "${searchQuery || q}". Try a different word or remove some filters.`
              : "Nothing matches your filters right now."}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 px-7 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold shadow-lg shadow-orange-200 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {fallbackProducts?.length > 0 && (
        <div className="mt-12">
          <h3 className="flex items-center gap-2 text-xl font-extrabold text-gray-900 mb-6">
            <Flame size={22} className="text-orange-500" />
            Popular right now
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fallbackProducts.map((product) => (
              <HeroProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderDrawer = () => (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setShowFilters(false)}
      />

      <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col">
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
          <h3 className="flex items-center gap-2 text-lg font-extrabold">
            <SlidersHorizontal size={19} />
            Filters
          </h3>
          <button
            type="button"
            onClick={() => setShowFilters(false)}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
            aria-label="Close filters"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* PRICE */}
          <div>
            <h4 className="text-sm font-extrabold text-gray-900 mb-3">
              Price Range
            </h4>
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder={searchFilters?.priceRange?.min ?? "Min"}
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-3 text-sm bg-gray-100 rounded-xl outline-none border border-transparent focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
                />
              </div>
              <span className="text-gray-300 font-bold">—</span>
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder={searchFilters?.priceRange?.max ?? "Max"}
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-3 text-sm bg-gray-100 rounded-xl outline-none border border-transparent focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
                />
              </div>
            </div>
          </div>

          {/* PREP TIME */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-extrabold text-gray-900 mb-3">
              <Clock size={16} className="text-orange-500" />
              Ready In
            </h4>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => updateParams({ maxPrepTime: "" })}
                className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                  !maxPrepTime
                    ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200"
                    : "bg-white text-gray-600 border-gray-200 hover:border-orange-300"
                }`}
              >
                Any
              </button>
              {PREP_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateParams({ maxPrepTime: m })}
                  className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                    Number(maxPrepTime) === m
                      ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200"
                      : "bg-white text-gray-600 border-gray-200 hover:border-orange-300"
                  }`}
                >
                  ≤ {m} min
                </button>
              ))}
            </div>
          </div>

          {/* MATCH MODE */}
          {q.trim().includes(" ") && (
            <label className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-orange-50 border border-orange-100 cursor-pointer">
              <div>
                <p className="text-sm font-extrabold text-gray-900">
                  Match all words
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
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
        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button
            type="button"
            onClick={clearAll}
            className="flex-1 py-3.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={applyPrice}
            className="flex-[1.5] py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold shadow-lg shadow-orange-200 hover:shadow-xl transition"
          >
            Show {searchTotal} items
          </button>
        </div>
      </div>
    </div>
  );

  // ================= RENDER =================
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-50/40">
      {/* ===== HERO BANNER ===== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 rounded-b-[2.5rem] shadow-lg shadow-orange-200/60">
        <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-white/10" />
        <div className="absolute top-10 right-40 w-24 h-24 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 -left-10 w-64 h-64 rounded-full bg-white/10" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-16 sm:pb-20">
          <button
            type="button"
            onClick={goBack}
            className="group inline-flex items-center gap-2 pl-2 pr-4 py-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm font-bold transition"
          >
            <span className="w-8 h-8 rounded-full bg-white text-orange-500 flex items-center justify-center group-hover:-translate-x-0.5 transition-transform">
              <ArrowLeft size={18} />
            </span>
            Back
          </button>

          <div className="mt-6">
            <p className="flex items-center gap-1.5 text-orange-100 text-sm font-semibold">
              <Sparkles size={15} />
              {q ? "Search results for" : "Browse our menu"}
            </p>
            <h1 className="mt-1 text-3xl sm:text-5xl font-extrabold text-white break-words">
              {q ? `"${q}"` : "All Food Items"}
            </h1>

            {!searchLoading && (
              <span className="inline-block mt-4 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-bold">
                {searchTotal} {searchTotal === 1 ? "item" : "items"} found
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        {/* ===== TOOLBAR (banner pe overlap) ===== */}
        <div className="-mt-8 relative bg-white rounded-3xl border border-orange-100 shadow-xl shadow-orange-100/60 p-3 sm:p-4">
          <div className="flex items-center gap-3">
            {/* Category pills (swipe) */}
            <div className="flex-1 min-w-0 flex items-center gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => updateParams({ category: "" })}
                className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold border transition ${
                  selectedCats.length === 0
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-md shadow-orange-200"
                    : "bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:text-orange-600"
                }`}
              >
                All
              </button>

              {catOptions.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleCategory(c.name)}
                  className={`shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border capitalize transition ${
                    isCatSelected(c.name)
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-md shadow-orange-200"
                      : "bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {c.name}
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      isCatSelected(c.name)
                        ? "bg-white/25 text-white"
                        : "bg-orange-50 text-orange-500"
                    }`}
                  >
                    {c.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="relative shrink-0 hidden sm:block">
              <ArrowUpDown
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none"
              />
              <select
                value={sort}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="appearance-none pl-10 pr-4 py-2.5 rounded-full bg-orange-50 border border-orange-100 text-sm font-bold text-gray-700 outline-none focus:ring-4 focus:ring-orange-100 cursor-pointer"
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
              className="shrink-0 relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition"
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
              {drawerFilterCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-orange-500 border-2 border-white text-[11px] font-extrabold flex items-center justify-center">
                  {drawerFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile sort */}
          <div className="sm:hidden relative mt-3">
            <ArrowUpDown
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none"
            />
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="w-full appearance-none pl-10 pr-4 py-2.5 rounded-full bg-orange-50 border border-orange-100 text-sm font-bold text-gray-700 outline-none"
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
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
              Active:
            </span>

            {(minPrice || maxPrice) && (
              <button
                type="button"
                onClick={() => updateParams({ minPrice: "", maxPrice: "" })}
                className="flex items-center gap-1.5 pl-3.5 pr-2.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold hover:bg-orange-200 transition"
              >
                ₹{minPrice || 0} - {maxPrice ? `₹${maxPrice}` : "Any"}
                <X size={14} />
              </button>
            )}
            {maxPrepTime && (
              <button
                type="button"
                onClick={() => updateParams({ maxPrepTime: "" })}
                className="flex items-center gap-1.5 pl-3.5 pr-2.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold hover:bg-orange-200 transition"
              >
                ≤ {maxPrepTime} min
                <X size={14} />
              </button>
            )}
            {match === "all" && (
              <button
                type="button"
                onClick={() => updateParams({ match: "" })}
                className="flex items-center gap-1.5 pl-3.5 pr-2.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold hover:bg-orange-200 transition"
              >
                Match all words
                <X size={14} />
              </button>
            )}

            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-bold text-gray-500 hover:text-orange-600 underline underline-offset-2 ml-1"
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
            <div className="bg-white rounded-3xl border border-red-100 shadow-sm p-12 text-center">
              <p className="text-red-500 font-bold">{searchError}</p>
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams(params))}
                className="mt-5 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold shadow-lg shadow-orange-200 hover:shadow-xl transition"
              >
                Try again
              </button>
            </div>
          ) : searchResults.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((product) => (
                  <HeroProductCard key={product._id} product={product} />
                ))}
              </div>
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