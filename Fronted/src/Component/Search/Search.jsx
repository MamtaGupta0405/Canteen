import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  SlidersHorizontal,
  Sparkles,
  UtensilsCrossed,
  X,
  Zap,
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
  {
    name: "Breakfast",
    emoji: "🥞",
    tag: "Morning fuel",
    tint: "from-amber-100 via-orange-50 to-amber-200/70 border-amber-200/80",
  },
  {
    name: "Meals",
    emoji: "🍛",
    tag: "Full plates",
    tint: "from-emerald-100 via-teal-50 to-teal-200/70 border-emerald-200/80",
  },
  {
    name: "Snacks",
    emoji: "🥪",
    tag: "Quick bites",
    tint: "from-yellow-100 via-amber-50 to-amber-200/70 border-yellow-200/80",
  },
  {
    name: "Beverages",
    emoji: "🥤",
    tag: "Chilled & hot",
    tint: "from-sky-100 via-blue-50 to-indigo-200/70 border-sky-200/80",
  },
  {
    name: "Desserts",
    emoji: "🍰",
    tag: "Sweet treats",
    tint: "from-pink-100 via-rose-50 to-fuchsia-200/70 border-pink-200/80",
  },
  {
    name: "Fast Food",
    emoji: "🍔",
    tag: "Hot & crispy",
    tint: "from-orange-100 via-red-50 to-rose-200/70 border-orange-200/80",
  },
];

const getLook = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("breakfast")) return ["🥞", "from-amber-100 to-orange-200"];
  if (n.includes("meal")) return ["🍛", "from-emerald-100 to-teal-200"];
  if (n.includes("snack")) return ["🥪", "from-yellow-100 to-amber-200"];
  if (n.includes("bever") || n.includes("drink"))
    return ["🥤", "from-sky-100 to-indigo-200"];
  if (n.includes("dessert") || n.includes("sweet"))
    return ["🍰", "from-pink-100 to-fuchsia-200"];
  if (n.includes("fast")) return ["🍔", "from-orange-100 to-rose-200"];
  if (n.includes("special")) return ["⭐", "from-rose-100 to-amber-200"];
  return ["🍽️", "from-violet-100 to-purple-200"];
};

export const Search = () => {
  const dispatch = useDispatch();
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

  const filterCount =
    (minPrice || maxPrice ? 1 : 0) +
    (maxPrepTime ? 1 : 0) +
    (match === "all" ? 1 : 0);
  const hasFilters = filterCount > 0 || selectedCats.length > 0;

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
    `shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap border transition-all duration-300 cursor-pointer ${
      active
        ? "bg-[#2b1608] border-[#2b1608] text-white shadow-md shadow-orange-950/15"
        : "bg-white border-orange-200/80 text-[#4a2a14] hover:border-orange-500 hover:bg-orange-50"
    }`;

  const inputCls =
    "w-full min-w-0 px-4 py-3 text-sm font-semibold text-[#2b1608] rounded-2xl border border-orange-200/90 bg-[#fffaf5] outline-none focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 transition-all";

  const renderCategoryPill = (
    key,
    label,
    emoji,
    gradient,
    active,
    onClick,
    count,
    idx = 0,
  ) => (
    <button
      key={key}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{ "--d": `${idx * 45}ms` }}
      className={`sb-pill group shrink-0 flex items-center gap-3 rounded-2xl px-3.5 py-2.5 border transition-all duration-300 cursor-pointer ${
        active
          ? "bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 border-transparent text-white shadow-lg shadow-orange-500/25 -translate-y-0.5"
          : "bg-white/95 border-orange-200/75 text-[#2b1608] hover:border-orange-400 hover:-translate-y-0.5 hover:shadow-md hover:shadow-orange-900/5"
      }`}
    >
      <span
        className={`sb-emoji grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-2xl shadow-2xs shrink-0`}
      >
        {emoji}
      </span>

      <div className="text-left pr-1">
        <span className="block text-xs sm:text-sm font-extrabold capitalize leading-tight">
          {label}
        </span>
        {count !== undefined ? (
          <span
            className={`block text-[11px] font-bold mt-0.5 ${
              active ? "text-orange-100" : "text-[#8a6a52]"
            }`}
          >
            {count} {count === 1 ? "dish" : "dishes"}
          </span>
        ) : (
          <span
            className={`block text-[11px] font-bold mt-0.5 ${
              active ? "text-orange-100" : "text-[#8a6a52]"
            }`}
          >
            Full menu
          </span>
        )}
      </div>
    </button>
  );

  const renderFiller = (count) => (
    <div
      className={`sb-up relative overflow-hidden flex flex-col items-center justify-center text-center gap-4 min-h-[320px] rounded-[2rem] border-2 border-dashed border-orange-300 bg-gradient-to-br from-[#fff3e6] via-[#fff8f0] to-[#ffedd5] p-8 ${
        count % 2 ? "sm:col-span-1" : "sm:col-span-2"
      } ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][count % 3]}`}
    >
      <div className="sb-dots pointer-events-none absolute inset-0 opacity-60" />
      <span
        className="sb-float relative text-7xl select-none"
        aria-hidden="true"
      >
        🍟
      </span>
      <h3 className="sb-display relative text-2xl font-extrabold text-[#2b1608]">
        Still <span className="sb-gradient-text">hungry?</span>
      </h3>
      <p className="relative text-sm font-medium text-[#7c5840] max-w-xs">
        Explore our entire campus menu and discover fresh daily favourites.
      </p>
      <button
        type="button"
        onClick={() => setParams(new URLSearchParams())}
        className="sb-shine relative inline-flex items-center gap-2 rounded-2xl bg-[#2b1608] hover:bg-orange-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-950/15 hover:-translate-y-0.5 transition-all cursor-pointer"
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
          className="sb-up transition-transform duration-300 hover:-translate-y-1.5"
          style={{ "--d": `${Math.min(i, 11) * 70}ms` }}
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
          className="sb-skel rounded-3xl border border-orange-100 bg-white p-4 space-y-3 shadow-sm"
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
    "w-10 h-10 grid place-items-center rounded-2xl text-sm font-extrabold transition-all duration-300 disabled:opacity-30 cursor-pointer";

  const renderPagination = () =>
    totalPages > 1 && (
      <div className="flex justify-center items-center gap-1.5 mt-12">
        <button
          type="button"
          aria-label="Previous page"
          disabled={!searchPagination?.hasPrev}
          onClick={() => updateParams({ page: page - 1 }, false)}
          className={`${pageBtn} border border-orange-200/80 bg-white text-[#2b1608] hover:border-orange-500 hover:text-orange-600`}
        >
          <ChevronLeft size={19} />
        </button>

        {pageNumbers.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => updateParams({ page: n }, false)}
            className={`${pageBtn} ${
              n === page
                ? "bg-[#2b1608] text-white shadow-md shadow-orange-950/20 scale-105"
                : "bg-white border border-orange-200/80 text-[#2b1608] hover:bg-orange-50 hover:text-orange-600"
            }`}
          >
            {n}
          </button>
        ))}

        <button
          type="button"
          aria-label="Next page"
          disabled={!searchPagination?.hasNext}
          onClick={() => updateParams({ page: page + 1 }, false)}
          className={`${pageBtn} border border-orange-200/80 bg-white text-[#2b1608] hover:border-orange-500 hover:text-orange-600`}
        >
          <ChevronRight size={19} />
        </button>
      </div>
    );

  const renderEmpty = () => (
    <div>
      <div className="sb-up rounded-[2rem] border-2 border-dashed border-orange-200 bg-white/95 px-6 py-14 text-center shadow-sm">
        <div className="sb-float text-7xl select-none" aria-hidden="true">
          🍽️
        </div>
        <h2 className="sb-display mt-5 text-2xl sm:text-3xl font-extrabold text-[#2b1608]">
          No dishes matched
        </h2>
        <p className="mt-2 text-sm font-medium text-[#7c5840] max-w-md mx-auto">
          {searchQuery || q
            ? `Nothing found for "${searchQuery || q}". Try another dish or clear active filters.`
            : "No menu items match these selected filters."}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="sb-shine mt-6 px-7 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-extrabold shadow-lg shadow-orange-300/60 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>

      {fallbackProducts?.length > 0 && (
        <div className="mt-10">
          <h3 className="sb-display flex items-center gap-2.5 text-2xl font-extrabold text-[#2b1608] mb-5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-100 text-orange-600">
              <Flame size={20} />
            </span>
            Popular on campus
          </h3>
          {renderCards(fallbackProducts)}
        </div>
      )}
    </div>
  );

  return (
    <div className="sb-body relative min-h-screen overflow-x-clip bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .sb-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .sb-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }
        .sb-noscroll { scrollbar-width: none; }
        .sb-noscroll::-webkit-scrollbar { display: none; }

        .sb-drop { animation: sbDrop .55s cubic-bezier(.16, 1, .3, 1) both; }
        @keyframes sbDrop { from { opacity: 0; transform: translateY(-16px); } to { opacity: 1; transform: none; } }

        .sb-title { animation: sbIn .65s cubic-bezier(.16, 1, .3, 1) both; }
        @keyframes sbIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }

        .sb-float { animation: sbFloat 4s ease-in-out infinite; }
        @keyframes sbFloat { 0%, 100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-10px) rotate(4deg); } }

        .sb-orbit { animation: sbSpin 22s linear infinite; }
        .sb-orbit-rev { animation: sbSpinRev 22s linear infinite; }
        @keyframes sbSpin { to { transform: rotate(360deg); } }
        @keyframes sbSpinRev { to { transform: rotate(-360deg); } }

        .sb-blob { animation: sbBlob 14s ease-in-out infinite; }
        @keyframes sbBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(35px,-25px) scale(1.1); }
          66% { transform: translate(-25px,22px) scale(.94); }
        }

        .sb-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: sbGradient 5s linear infinite;
        }
        @keyframes sbGradient { to { background-position: 250% 0; } }

        .sb-shine { position: relative; overflow: hidden; }
        .sb-shine::after {
          content: ""; position: absolute; top: 0; left: -75%;
          width: 45%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.45), transparent);
          transform: skewX(-22deg);
          animation: sbShine 3.4s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes sbShine { 0% { left: -75%; } 55%, 100% { left: 135%; } }

        .sb-dots {
          background-image: radial-gradient(rgba(234,88,12,.16) 1.3px, transparent 1.3px);
          background-size: 20px 20px;
        }

        .sb-pill {
          animation: sbPill .5s cubic-bezier(.22, 1.35, .36, 1) both;
          animation-delay: var(--d, 0ms);
        }
        @keyframes sbPill { from { opacity: 0; transform: translateY(14px) scale(.92); } to { opacity: 1; transform: none; } }
        .sb-pill:hover .sb-emoji { animation: sbWiggle .55s ease; }
        @keyframes sbWiggle { 25% { transform: rotate(-12deg) scale(1.08); } 50% { transform: rotate(10deg) scale(1.08); } 75% { transform: rotate(-4deg); } }

        .sb-chips > * { animation: sbRight .45s ease both; }
        @keyframes sbRight { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: none; } }

        .sb-body button:active { scale: .96; }

        .sb-up { animation: sbCard .65s cubic-bezier(.16,.85,.25,1) both; animation-delay: var(--d, 0ms); }
        @keyframes sbCard { from { opacity: 0; transform: translateY(28px) scale(.96); } to { opacity: 1; transform: none; } }

        .sb-modal { animation: sbModal .35s cubic-bezier(.16, 1, .3, 1) both; }
        @keyframes sbModal { from { opacity: 0; transform: translateY(36px) scale(.96); } to { opacity: 1; transform: none; } }

        .sb-skel > div { background: linear-gradient(100deg, #ffedd5 30%, #fff7ed 50%, #ffedd5 70%); background-size: 250% 100%; animation: sbShimmer 1.3s linear infinite; }
        @keyframes sbShimmer { to { background-position: -250% 0; } }

        @media (prefers-reduced-motion: reduce) {
          .sb-drop, .sb-title, .sb-float, .sb-orbit, .sb-orbit-rev, .sb-blob, .sb-pill, .sb-pill:hover .sb-emoji, .sb-chips > *, .sb-up, .sb-modal, .sb-skel > div, .sb-gradient-text, .sb-shine::after { animation: none !important; }
        }
      `}</style>

      {/* Ambient Glow Blobs */}
      <div className="pointer-events-none absolute top-24 -left-24 h-96 w-96 rounded-full bg-orange-300/20 blur-3xl sb-blob" />
      <div
        className="pointer-events-none absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-rose-300/20 blur-3xl sb-blob"
        style={{ animationDelay: "-5s" }}
      />

      {/* ===== STICKY TOP BAR ===== */}
      <SearchTopBar />

      {/* ===== SPLIT BENTO HERO + ORBITING STAGE ===== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-orange-200/80 bg-gradient-to-br from-[#fff2e2] via-[#fff9f2] to-[#ffedd5] p-6 sm:p-9 shadow-xl shadow-orange-950/5">
          <div className="sb-dots pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black,transparent_82%)]" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6">
            {/* Left Editorial Content */}
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/95 px-3.5 py-1 text-xs font-extrabold text-orange-700 shadow-2xs mb-3.5">
                <span className="h-2 w-2 rounded-full bg-orange-500 animate-ping" />
                <Sparkles size={13} className="text-orange-500" />
                CampusBite Kitchen Live
              </div>

              <h1 className="sb-title sb-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2b1608] break-words leading-[1.1]">
                {q ? (
                  <>
                    Craving{" "}
                    <span className="sb-gradient-text capitalize">"{q}"</span>
                  </>
                ) : category ? (
                  <>
                    Fresh <span className="sb-gradient-text">{category}</span>
                  </>
                ) : (
                  <>
                    Find your next{" "}
                    <span className="sb-gradient-text">campus bite.</span>
                  </>
                )}
              </h1>

              {/* Status & Active Filter Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#2b1608] text-white px-4 py-1.5 text-xs sm:text-sm font-extrabold shadow-sm">
                  <UtensilsCrossed size={14} className="text-amber-400" />
                  {searchLoading
                    ? "Scanning menu..."
                    : `${searchTotal} ${searchTotal === 1 ? "dish" : "dishes"} available`}
                </span>

                {selectedCats.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200 px-3 py-1.5 text-xs font-extrabold text-orange-700 hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
                  >
                    {cat} <X size={13} />
                  </button>
                ))}

                {maxPrepTime && (
                  <button
                    type="button"
                    onClick={() => updateParams({ maxPrepTime: "" })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200 px-3 py-1.5 text-xs font-extrabold text-orange-700 hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <Clock size={12} /> ≤ {maxPrepTime}m <X size={13} />
                  </button>
                )}

                {(minPrice || maxPrice) && (
                  <button
                    type="button"
                    onClick={() => updateParams({ minPrice: "", maxPrice: "" })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200 px-3 py-1.5 text-xs font-extrabold text-orange-700 hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
                  >
                    ₹{minPrice || 0} – ₹{maxPrice || "∞"} <X size={13} />
                  </button>
                )}
              </div>
            </div>

            {/* Right Rotating Food Orbit Stage */}
            <div
              className="hidden md:flex md:col-span-4 justify-center items-center select-none"
              aria-hidden="true"
            >
              <div className="relative grid h-44 w-44 place-items-center">
                {/* Dashed Orbit Ring */}
                <div className="sb-orbit absolute inset-0 rounded-full border-2 border-dashed border-orange-300/80">
                  <span className="sb-orbit-rev absolute -top-4 left-1/2 -translate-x-1/2 grid h-9 w-9 place-items-center rounded-full bg-white shadow-md text-xl">
                    🍔
                  </span>
                  <span className="sb-orbit-rev absolute -bottom-3 left-4 grid h-9 w-9 place-items-center rounded-full bg-white shadow-md text-xl">
                    🍕
                  </span>
                  <span className="sb-orbit-rev absolute -bottom-3 right-4 grid h-9 w-9 place-items-center rounded-full bg-white shadow-md text-xl">
                    🥤
                  </span>
                </div>

                {/* Center Floating Platter */}
                <div className="sb-float grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-xl shadow-orange-500/30 text-5xl">
                  🍱
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Dock */}
        <div className="sb-noscroll mt-5 flex gap-3 overflow-x-auto py-2 px-1">
          {renderCategoryPill(
            "all",
            "All Items",
            "🍱",
            "from-orange-100 to-amber-200",
            selectedCats.length === 0,
            () => updateParams({ category: "" }),
            undefined,
            0,
          )}
          {circles.map((c, idx) => {
            const [emoji, gradient] = getLook(c.name);
            return renderCategoryPill(
              c.name,
              c.name,
              emoji,
              gradient,
              isCatSelected(c.name),
              () => toggleCategory(c.name),
              c.count,
              idx + 1,
            );
          })}
        </div>
      </section>

      {/* ===== STICKY QUICK FILTERS BAR ===== */}
      <div className="sticky top-[94px] sm:top-[102px] z-30 bg-[#fffaf5]/90 backdrop-blur-xl border-y border-orange-200/60 mt-2">
        <div className="sb-chips sb-noscroll max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setShowFilters(true)}
            className={chip(filterCount > 0)}
          >
            <SlidersHorizontal size={15} />
            Filters {filterCount > 0 && `(${filterCount})`}
          </button>

          <select
            value={sort}
            aria-label="Sort by"
            onChange={(e) => updateParams({ sort: e.target.value })}
            className={`${chip(sort !== "relevance")} outline-none`}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="text-gray-900">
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
            <Zap size={14} className="text-amber-500" /> Under 15 min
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
              className="shrink-0 px-3.5 py-2 rounded-full bg-orange-100 hover:bg-orange-500 hover:text-white text-xs sm:text-sm font-extrabold text-orange-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              Reset all
            </button>
          )}
        </div>
      </div>

      {/* ===== MAIN RESULTS GRID ===== */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {searchLoading ? (
          renderSkeleton()
        ) : searchError ? (
          <div className="sb-up rounded-[2rem] border border-red-100 bg-white px-6 py-14 text-center shadow-lg shadow-red-900/5">
            <p className="text-red-500 font-extrabold">{searchError}</p>
            <button
              type="button"
              onClick={() => setParams(new URLSearchParams(params))}
              className="sb-shine mt-5 px-7 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-extrabold shadow-lg shadow-orange-300/60 cursor-pointer"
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

      {/* ===== BENTO EXPLORE CATEGORIES ===== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
              Browse by mood
            </p>
            <h2 className="sb-display text-2xl sm:text-3xl font-extrabold text-[#2b1608] mt-0.5">
              Explore <span className="sb-gradient-text">Categories</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {EXPLORE.map(({ name, emoji, tag, tint }, idx) => (
            <button
              key={name}
              type="button"
              onClick={() => setParams(new URLSearchParams({ category: name }))}
              style={{ "--d": `${idx * 60}ms` }}
              className={`sb-up group relative overflow-hidden rounded-[1.75rem] border bg-gradient-to-br ${tint} p-5 flex flex-col items-start justify-between min-h-[152px] shadow-xs hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-950/10 transition-all duration-300 cursor-pointer text-left`}
            >
              <span className="text-4xl sm:text-5xl transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6">
                {emoji}
              </span>

              <div className="mt-4 w-full flex items-end justify-between gap-2">
                <div>
                  <span className="sb-display block text-sm sm:text-base font-extrabold text-[#2b1608]">
                    {name}
                  </span>
                  <span className="block text-[11px] font-bold text-[#7c5840]">
                    {tag}
                  </span>
                </div>

                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/85 text-[#2b1608] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===== TODAY'S SPECIAL ===== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-20 min-w-0">
        <TodaySpecial />
      </section>

      {/* ===== FILTER MODAL ===== */}
      {showFilters && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4">
          <div
            className="absolute inset-0 bg-[#2b1608]/50 backdrop-blur-xs transition-opacity"
            onClick={() => setShowFilters(false)}
          />
          <div className="sb-modal relative w-full sm:max-w-md max-h-[85vh] overflow-y-auto bg-white rounded-t-[2rem] sm:rounded-[2rem] border border-orange-100 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-orange-100">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-100 text-orange-600">
                  <SlidersHorizontal size={18} />
                </span>
                <div>
                  <h3 className="sb-display text-xl font-extrabold text-[#2b1608]">
                    Refine Menu
                  </h3>
                  <p className="text-xs font-semibold text-[#8a6a52]">
                    Filter by budget & prep speed
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowFilters(false)}
                aria-label="Close filters"
                className="grid h-9 w-9 place-items-center rounded-full bg-orange-50 text-[#4a2a14] hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <h4 className="mt-5 mb-3 text-xs font-extrabold uppercase tracking-wider text-[#8a6a52]">
              Price Range (₹)
            </h4>
            <div className="flex gap-3">
              <input
                type="number"
                min="0"
                aria-label="Minimum price"
                placeholder={searchFilters?.priceRange?.min ?? "Min ₹"}
                value={minInput}
                onChange={(e) => setMinInput(e.target.value)}
                className={inputCls}
              />
              <input
                type="number"
                min="0"
                aria-label="Maximum price"
                placeholder={searchFilters?.priceRange?.max ?? "Max ₹"}
                value={maxInput}
                onChange={(e) => setMaxInput(e.target.value)}
                className={inputCls}
              />
            </div>

            <h4 className="mt-6 mb-3 text-xs font-extrabold uppercase tracking-wider text-[#8a6a52]">
              Preparation Time
            </h4>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateParams({ maxPrepTime: "" })}
                className={chip(!maxPrepTime)}
              >
                Any time
              </button>
              {PREP_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateParams({ maxPrepTime: m })}
                  className={chip(Number(maxPrepTime) === m)}
                >
                  Under {m} min
                </button>
              ))}
            </div>

            {q.trim().includes(" ") && (
              <label className="mt-6 flex items-center justify-between rounded-2xl border border-orange-100 bg-[#fffaf5] px-4 py-3.5 text-sm font-bold text-[#2b1608] cursor-pointer">
                <span>Match all search words</span>
                <input
                  type="checkbox"
                  checked={match === "all"}
                  onChange={(e) =>
                    updateParams({ match: e.target.checked ? "all" : "" })
                  }
                  className="w-5 h-5 accent-orange-500 rounded"
                />
              </label>
            )}

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 py-3.5 rounded-2xl border border-orange-200 bg-white text-[#4a2a14] hover:bg-orange-50 text-sm font-extrabold transition-colors cursor-pointer"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={applyPrice}
                className="sb-shine flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white text-sm font-extrabold shadow-lg shadow-orange-300/60 cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
