import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { SearchTopBar } from "./SearchTopBar";

import { HeroProductCard } from "../Hero/HeroProductCard";
import { TodaySpecial } from "../Hero/TodaySpecial";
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
const PRICE_CHIPS = [50, 100, 200];

// Names must match the categories stored in the database
const EXPLORE = [
  { name: "Breakfast", emoji: "🥞", tint: "from-amber-100 to-orange-200" },
  { name: "Meals", emoji: "🍛", tint: "from-emerald-100 to-teal-200" },
  { name: "Snacks", emoji: "🥪", tint: "from-yellow-100 to-amber-200" },
  { name: "Beverages", emoji: "🥤", tint: "from-sky-100 to-indigo-200" },
  { name: "Desserts", emoji: "🍰", tint: "from-pink-100 to-fuchsia-200" },
  { name: "Fast Food", emoji: "🍔", tint: "from-orange-100 to-rose-200" },
];

const getLook = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("breakfast")) return ["🥞", "bg-amber-100"];
  if (n.includes("meal")) return ["🍛", "bg-emerald-100"];
  if (n.includes("snack")) return ["🥪", "bg-yellow-100"];
  if (n.includes("bever") || n.includes("drink")) return ["🥤", "bg-sky-100"];
  if (n.includes("dessert") || n.includes("sweet"))
    return ["🍰", "bg-pink-100"];
  if (n.includes("fast")) return ["🍔", "bg-orange-100"];
  if (n.includes("special")) return ["⭐", "bg-rose-100"];
  return ["🍽️", "bg-violet-100"];
};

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

  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";
  const maxPrepTime = params.get("maxPrepTime") || "";
  const sort = params.get("sort") || "relevance";
  const match = params.get("match") || "any";
  const page = Number(params.get("page")) || 1;

  const selectedCats = category ? category.split(",").filter(Boolean) : [];

  const [minInput, setMinInput] = useState(minPrice);
  const [maxInput, setMaxInput] = useState(maxPrice);
  const [showFilters, setShowFilters] = useState(false);
  const [catOptions, setCatOptions] = useState([]);

  useEffect(() => {
    setMinInput(minPrice);
    setMaxInput(maxPrice);
  }, [minPrice, maxPrice]);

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

  useEffect(() => {
    if (!category && searchFilters?.categories) {
      setCatOptions(searchFilters.categories);
    }
  }, [searchFilters, category]);

  useEffect(() => {
    document.body.style.overflow = showFilters ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showFilters]);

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
    setMinInput("");
    setMaxInput("");
    setShowFilters(false);
  };

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const filterCount =
    (minPrice || maxPrice ? 1 : 0) +
    (maxPrepTime ? 1 : 0) +
    (match === "all" ? 1 : 0);
  const hasFilters = filterCount > 0 || selectedCats.length > 0;

  // Show a circle for a selected category even if it is not in the list
  const circles = [
    ...catOptions,
    ...selectedCats
      .filter(
        (s) =>
          !catOptions.some((c) => c.name.toLowerCase() === s.toLowerCase()),
      )
      .map((name) => ({ name })),
  ];

  const totalPages = searchPagination?.totalPages || 0;

  const pageNumbers = (() => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    let start = Math.max(page - 2, 1);
    const end = Math.min(start + 4, totalPages);
    start = Math.max(end - 4, 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  })();

  const chip = (active) =>
    `shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap border transition-colors ${
      active
        ? "bg-orange-50 border-orange-500 text-orange-700"
        : "bg-white border-gray-200 text-gray-700 hover:border-gray-400"
    }`;

  const inputCls =
    "w-full min-w-0 px-4 py-3 text-sm rounded-2xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  const renderCircle = (key, label, emoji, bg, active, onClick, count) => (
    <button
      key={key}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="sb-circle shrink-0 w-20 sm:w-24 text-center"
    >
      <span
        className={`relative mx-auto grid place-items-center w-16 h-16 sm:w-20 sm:h-20 rounded-full text-3xl sm:text-4xl ${bg} ${
          active ? "ring-4 ring-orange-500 ring-offset-2" : ""
        }`}
      >
        {emoji}
        {count !== undefined && (
          <span className="absolute -bottom-1 -right-1 min-w-[22px] px-1.5 py-0.5 rounded-full bg-white shadow text-[11px] font-bold text-gray-700">
            {count}
          </span>
        )}
      </span>
      <span
        className={`mt-2 block truncate text-xs sm:text-sm font-semibold capitalize ${active ? "text-orange-600" : "text-gray-700"}`}
      >
        {label}
      </span>
    </button>
  );

  // Card that fills the empty space in the last row
  const renderFiller = (count) => (
    <div
      className={`sb-up flex flex-col items-center justify-center text-center gap-4 min-h-[320px] rounded-3xl border-2 border-dashed border-orange-300 bg-gradient-to-br from-orange-50 to-rose-50 p-8 ${
        count % 2 ? "sm:col-span-1" : "sm:col-span-2"
      } ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][count % 3]}`}
    >
      <span className="sb-float text-7xl" aria-hidden="true">
        🍟
      </span>
      <h3 className="text-2xl font-extrabold">Still hungry?</h3>
      <p className="text-sm text-gray-500 max-w-xs">
        Browse the full menu and find something you love.
      </p>
      <button
        type="button"
        onClick={() => setParams(new URLSearchParams())}
        className="inline-flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 px-6 py-3 text-sm font-bold text-white"
      >
        View full menu <ArrowRight size={17} />
      </button>
    </div>
  );

  const renderCards = (list, withFiller = false) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((product, i) => (
        <div
          key={product._id}
          className="sb-up"
          style={{ "--d": `${Math.min(i, 11) * 80}ms` }}
        >
          <HeroProductCard product={product} />
        </div>
      ))}
      {withFiller && renderFiller(list.length)}
    </div>
  );

  const renderSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="sb-skel rounded-3xl border border-gray-100 p-4 space-y-3"
        >
          <div className="h-44 rounded-2xl" />
          <div className="h-5 w-2/3 rounded-lg" />
          <div className="h-5 w-1/3 rounded-lg" />
          <div className="h-11 rounded-xl" />
        </div>
      ))}
    </div>
  );

  const pageBtn =
    "w-10 h-10 grid place-items-center rounded-full text-sm font-bold transition-colors disabled:opacity-30";

  const renderPagination = () =>
    totalPages > 1 && (
      <div className="flex justify-center items-center gap-1 mt-12">
        <button
          type="button"
          aria-label="Previous page"
          disabled={!searchPagination?.hasPrev}
          onClick={() => updateParams({ page: page - 1 }, false)}
          className={pageBtn}
        >
          <ChevronLeft size={20} />
        </button>
        {pageNumbers.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => updateParams({ page: n }, false)}
            className={`${pageBtn} ${n === page ? "bg-orange-500 text-white" : "hover:bg-orange-50"}`}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          aria-label="Next page"
          disabled={!searchPagination?.hasNext}
          onClick={() => updateParams({ page: page + 1 }, false)}
          className={pageBtn}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    );

  const renderEmpty = () => (
    <div>
      <div className="text-center py-12">
        <div className="sb-float text-7xl" aria-hidden="true">
          🍽️
        </div>
        <h2 className="mt-5 text-2xl font-extrabold">No items found</h2>
        <p className="mt-2 text-sm text-gray-500">
          {searchQuery || q
            ? `We couldn't find anything for "${searchQuery || q}". Try a different search.`
            : "No items match these filters."}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="mt-6 px-7 py-3 rounded-full bg-orange-500 text-white text-sm font-bold"
          >
            Clear filters
          </button>
        )}
      </div>

      {fallbackProducts?.length > 0 && (
        <div className="mt-6">
          <h3 className="flex items-center gap-2 text-xl font-extrabold mb-5">
            <Flame className="text-orange-500" /> Popular right now
          </h3>
          {renderCards(fallbackProducts)}
        </div>
      )}
    </div>
  );

  return (
    <div className="sb-body min-h-screen bg-gradient-to-b from-orange-50/60 via-white to-rose-50/50 text-gray-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .sb-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .sb-noscroll { scrollbar-width: none; }
        .sb-noscroll::-webkit-scrollbar { display: none; }

        .sb-title { animation: sbIn .6s ease both; }
        @keyframes sbIn { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: none; } }

        .sb-float { animation: sbFloat 4s ease-in-out infinite; }
        @keyframes sbFloat { 0%, 100% { translate: 0 0; rotate: -8deg; } 50% { translate: 0 -12px; rotate: 8deg; } }

        .sb-circle { animation: sbPop .5s cubic-bezier(.3,1.6,.5,1) both; }
        @keyframes sbPop { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
        .sb-circle:hover > span:first-child { animation: sbWiggle .6s ease; }
        @keyframes sbWiggle { 25% { rotate: -14deg; } 50% { rotate: 12deg; } 75% { rotate: -6deg; } }

        .sb-chips > * { animation: sbRight .45s ease both; }
        @keyframes sbRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: none; } }

        .sb-body button:active { scale: .95; }

        .sb-up { animation: sbCard .7s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms); }
        @keyframes sbCard { from { opacity: 0; transform: translateY(40px) scale(.92); } to { opacity: 1; transform: none; } }

        .sb-skel > div { background: linear-gradient(100deg, #f3f4f6 30%, #fff7ed 50%, #f3f4f6 70%); background-size: 250% 100%; animation: sbShimmer 1.3s linear infinite; }
        @keyframes sbShimmer { to { background-position: -250% 0; } }

        @media (prefers-reduced-motion: reduce) {
          .sb-title, .sb-float, .sb-circle, .sb-circle > span, .sb-chips > *, .sb-up, .sb-skel > div { animation: none !important; }
        }
      `}</style>
      <SearchTopBar />

      {/* ===== BANNER ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-orange-500 via-orange-400 to-rose-400 text-white px-5 sm:px-10 py-8 sm:py-12 shadow-xl shadow-orange-200">
          <div className="absolute -right-10 -top-16 w-64 h-64 rounded-full bg-white/15" />
          <div className="absolute right-40 -bottom-24 w-48 h-48 rounded-full bg-white/10" />
          <div
            className="hidden md:flex absolute right-10 inset-y-0 items-center gap-8 text-7xl"
            aria-hidden="true"
          >
            <span className="sb-float">🍔</span>
            <span className="sb-float" style={{ animationDelay: "-1.3s" }}>
              🍕
            </span>
            <span className="sb-float" style={{ animationDelay: "-2.6s" }}>
              🥤
            </span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={goBack}
              aria-label="Go back"
              className="w-11 h-11 grid place-items-center rounded-full bg-white text-orange-600 shadow-md"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="sb-title mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight break-words md:max-w-[55%]">
              {q ? (
                <span className="capitalize">{q}</span>
              ) : (
                category || "What are you craving?"
              )}
            </h1>
            <p className="mt-3 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold">
              {searchLoading
                ? "Searching..."
                : `${searchTotal} ${searchTotal === 1 ? "item" : "items"} found`}
            </p>
          </div>
        </div>

        <div className="sb-noscroll mt-5 flex gap-2 sm:gap-4 overflow-x-auto py-3 px-1">
          {renderCircle(
            "all",
            "All",
            "🍱",
            "bg-orange-100",
            selectedCats.length === 0,
            () => updateParams({ category: "" }),
          )}
          {circles.map((c) => {
            const [emoji, bg] = getLook(c.name);
            return renderCircle(
              c.name,
              c.name,
              emoji,
              bg,
              isCatSelected(c.name),
              () => toggleCategory(c.name),
              c.count,
            );
          })}
        </div>
      </div>

      {/* ===== STICKY QUICK FILTERS ===== */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-y border-orange-100">
        <div className="sb-chips sb-noscroll max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setShowFilters(true)}
            className={chip(filterCount > 0)}
          >
            <SlidersHorizontal size={15} /> Filters{" "}
            {filterCount > 0 && `(${filterCount})`}
          </button>

          <select
            value={sort}
            aria-label="Sort by"
            onChange={(e) => updateParams({ sort: e.target.value })}
            className={`${chip(sort !== "relevance")} cursor-pointer outline-none`}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              updateParams({ maxPrepTime: maxPrepTime === "15" ? "" : 15 })
            }
            className={chip(maxPrepTime === "15")}
          >
            ⚡ Under 15 min
          </button>

          {PRICE_CHIPS.map((p) => {
            const active = !minPrice && maxPrice === String(p);
            return (
              <button
                key={p}
                type="button"
                onClick={() =>
                  updateParams({ minPrice: "", maxPrice: active ? "" : p })
                }
                className={chip(active)}
              >
                Under ₹{p}
              </button>
            );
          })}

          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="shrink-0 px-2 text-sm font-bold text-orange-600 whitespace-nowrap"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* ===== RESULTS ===== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {searchLoading ? (
          renderSkeleton()
        ) : searchError ? (
          <div className="text-center py-12">
            <p className="text-red-500 font-bold">{searchError}</p>
            <button
              type="button"
              onClick={() => setParams(new URLSearchParams(params))}
              className="mt-5 px-7 py-3 rounded-full bg-orange-500 text-white text-sm font-bold"
            >
              Try again
            </button>
          </div>
        ) : searchResults.length > 0 ? (
          <>
            {renderCards(searchResults, !searchPagination?.hasNext)}
            {renderPagination()}
          </>
        ) : (
          renderEmpty()
        )}
      </main>

      {/* ===== EXPLORE ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-2xl font-extrabold mb-5">Explore more</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {EXPLORE.map(({ name, emoji, tint }) => (
            <button
              key={name}
              type="button"
              onClick={() => setParams(new URLSearchParams({ category: name }))}
              className={`rounded-3xl bg-gradient-to-br ${tint} py-7 flex flex-col items-center gap-3 hover:-translate-y-2 hover:shadow-xl transition duration-300`}
            >
              <span className="text-5xl">{emoji}</span>
              <span className="text-sm font-bold">{name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== TODAY'S SPECIAL ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-20 min-w-0">
        <TodaySpecial />
      </section>

      {/* ===== FILTER POPUP ===== */}
      {showFilters && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowFilters(false)}
          />
          <div className="sb-up relative w-full sm:max-w-md max-h-[85vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold">Filters</h3>
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                aria-label="Close filters"
                className="p-2 rounded-full bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <h4 className="mt-6 mb-3 text-sm font-bold">Price (₹)</h4>
            <div className="flex gap-3">
              <input
                type="number"
                min="0"
                aria-label="Minimum price"
                placeholder={searchFilters?.priceRange?.min ?? "Min"}
                value={minInput}
                onChange={(e) => setMinInput(e.target.value)}
                className={inputCls}
              />
              <input
                type="number"
                min="0"
                aria-label="Maximum price"
                placeholder={searchFilters?.priceRange?.max ?? "Max"}
                value={maxInput}
                onChange={(e) => setMaxInput(e.target.value)}
                className={inputCls}
              />
            </div>

            <h4 className="mt-6 mb-3 text-sm font-bold">Ready in</h4>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateParams({ maxPrepTime: "" })}
                className={chip(!maxPrepTime)}
              >
                Any
              </button>
              {PREP_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateParams({ maxPrepTime: m })}
                  className={chip(Number(maxPrepTime) === m)}
                >
                  {m} min
                </button>
              ))}
            </div>

            {q.trim().includes(" ") && (
              <label className="mt-6 flex items-center justify-between text-sm font-bold cursor-pointer">
                Match all words
                <input
                  type="checkbox"
                  checked={match === "all"}
                  onChange={(e) =>
                    updateParams({ match: e.target.checked ? "all" : "" })
                  }
                  className="w-5 h-5 accent-orange-500"
                />
              </label>
            )}

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 py-3.5 rounded-2xl border border-gray-200 text-sm font-bold"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={applyPrice}
                className="flex-1 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
