import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Flame,
  Home,
  Search as SearchIcon,
  Sparkles,
  X,
} from "lucide-react";

const QUICK_CRAVINGS = ["Burger", "Cold Coffee", "Samosa", "Pizza", "Maggi"];

export const SearchTopBar = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const [text, setText] = useState(q);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setText(q);
  }, [q]);

  const applyQuery = (raw) => {
    const query = raw.trim();
    const next = new URLSearchParams(params);
    if (query) {
      next.set("q", query);
    } else {
      next.delete("q");
    }
    next.delete("page");
    setParams(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    applyQuery(text);
  };

  const handleClear = () => {
    setText("");
    if (q) applyQuery("");
  };

  const handleQuickTag = (tag) => {
    setText(tag);
    applyQuery(tag);
  };

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <header className="sb-drop sticky top-0 z-40 border-b border-orange-200/60 bg-[#fffaf5]/85 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 pb-2.5">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Back Button */}
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="group shrink-0 grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-2xl border border-orange-200/80 bg-white text-[#2b1608] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-500 hover:text-white active:scale-90 cursor-pointer"
          >
            <ArrowLeft
              size={19}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
          </button>

          {/* Home Pill */}
          <Link
            to="/"
            aria-label="Home"
            className="group shrink-0 h-11 sm:h-12 px-3.5 sm:px-4 inline-flex items-center gap-2 rounded-2xl border border-orange-200/80 bg-white shadow-xs font-extrabold text-xs sm:text-sm text-[#2b1608] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-500 hover:text-white active:scale-95"
          >
            <Home
              size={17}
              className="text-orange-500 group-hover:text-white transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110"
            />
            <span className="hidden md:inline">Home</span>
          </Link>

          {/* Animated Search Capsule */}
          <form
            onSubmit={handleSubmit}
            role="search"
            className={`relative flex-1 min-w-0 h-11 sm:h-12 flex items-center gap-2 rounded-2xl bg-white border pl-3.5 sm:pl-4 pr-1.5 transition-all duration-300 ${
              focused
                ? "border-orange-500 shadow-lg shadow-orange-500/15 ring-4 ring-orange-500/15"
                : "border-orange-200/90 shadow-sm shadow-orange-900/5 hover:border-orange-300"
            }`}
          >
            <SearchIcon
              size={18}
              className={`shrink-0 transition-all duration-300 ${
                focused
                  ? "text-orange-500 scale-110 rotate-6"
                  : "text-[#9a765c]"
              }`}
            />

            <input
              type="text"
              value={text}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => setText(e.target.value)}
              placeholder="Craving burger, cold coffee, paneer wrap..."
              aria-label="Search food"
              className="w-full min-w-0 bg-transparent outline-none text-xs sm:text-sm font-semibold text-[#2b1608] placeholder:text-[#9a765c]"
            />

            {text && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="shrink-0 grid h-7 w-7 place-items-center rounded-xl bg-orange-100/90 text-orange-700 hover:bg-orange-500 hover:text-white transition-all duration-200 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}

            <button
              type="submit"
              aria-label="Search"
              className="sb-shine shrink-0 h-8 sm:h-9 px-3.5 sm:px-5 rounded-xl bg-gradient-to-r from-[#2b1608] via-[#4a2511] to-orange-600 hover:from-orange-500 hover:to-red-500 hover:shadow-lg hover:shadow-orange-400/35 active:scale-95 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
            >
              <Sparkles size={14} className="hidden sm:inline text-amber-300" />
              <SearchIcon size={15} className="sm:hidden" />
              <span className="hidden sm:inline">Find</span>
            </button>
          </form>
        </div>

        {/* Trending Cravings Strip */}
        <div className="sb-noscroll mt-2 flex items-center gap-1.5 overflow-x-auto pl-1">
          <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#8a6a52] mr-1">
            <Flame size={12} className="text-orange-500" />
            Trending:
          </span>

          {QUICK_CRAVINGS.map((item) => {
            const active = q.toLowerCase() === item.toLowerCase();
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleQuickTag(active ? "" : item)}
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-orange-500 text-white shadow-xs"
                    : "bg-orange-100/60 text-[#5c361c] hover:bg-orange-200/80"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
