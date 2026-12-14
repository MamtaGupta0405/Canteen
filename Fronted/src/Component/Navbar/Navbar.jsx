import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Utensils, ShoppingCart, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Auth } from "../Auth/Auth";
import { getCartThunk } from "../../Store/AddToCard/CartApi";

// Search bar ke andar kisi bhi element pe focus border/outline/ring nahi aayega
const searchStyles = `
  .nav-search *,
  .nav-search *:focus,
  .nav-search *:focus-visible,
  .nav-search *:active {
    outline: none !important;
    box-shadow: none !important;
    -webkit-tap-highlight-color: transparent;
  }
  .nav-search input,
  .nav-search input:focus,
  .nav-search input:focus-visible {
    border: 0 !important;
    background: transparent !important;
    -webkit-appearance: none;
    appearance: none;
  }
`;

export const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const { cart } = useSelector((state) => state.CardReducer);
  const { isAuthorized } = useSelector((state) => state.userReducer);

  useEffect(() => {
    if (isAuthorized) {
      dispatch(getCartThunk());
    }
  }, [dispatch, isAuthorized]);

  useEffect(() => {
    if (location.pathname === "/search") {
      setSearch(new URLSearchParams(location.search).get("q") || "");
    } else {
      setSearch("");
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = isAuthorized ? cart?.length || 0 : 0;

  const handleSearch = (e) => {
    e.preventDefault();
    const query = search.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const renderSearchForm = (className = "") => (
    <form
      onSubmit={handleSearch}
      className={`nav-search group flex items-center bg-white rounded-xl pl-3 sm:pl-4 pr-1.5 py-1 sm:py-1.5 border border-gray-200 transition-colors duration-200 hover:border-gray-300 focus-within:border-orange-500 ${className}`}
    >
      <button
        type="submit"
        aria-label="Search"
        className="shrink-0 text-gray-400 group-focus-within:text-orange-500 transition-colors"
      >
        <Search size={17} />
      </button>

      <input
        type="text"
        placeholder="Search food, snacks, drinks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full min-w-0 px-2.5 sm:px-3 py-1 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400"
      />

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="p-1 sm:p-1.5 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition shrink-0"
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}

      <button
        type="submit"
        className="shrink-0 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 active:scale-95 text-white px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ml-1 cursor-pointer"
      >
        Search
      </button>
    </form>
  );

  return (
    <nav
      className={`w-full sticky top-0 z-50 backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
          : "bg-white/85"
      }`}
    >
      <style>{searchStyles}</style>

      {/* Top accent line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500" />

      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-6">
        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2 sm:gap-3 shrink-0"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/30 transition-transform duration-300 group-hover:scale-105">
            <Utensils
              size={18}
              className="text-white sm:w-[21px] sm:h-[21px]"
            />
          </div>

          <div className="leading-none">
            <h1 className="text-base sm:text-[22px] font-extrabold tracking-tight text-gray-900">
              Campus<span className="text-orange-500">Bite</span>
            </h1>

            <p className="hidden sm:block mt-1 text-[11px] text-gray-500 font-medium">
              Fresh Food, Happy Campus!
            </p>
          </div>
        </Link>

        {/* Search Bar (desktop) */}
        {renderSearchForm("hidden md:flex flex-1 max-w-xl")}

        {/* Right Side */}
        <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0 ml-auto sm:ml-0">
          {/* Cart */}
          <Link
            to="/MyCart"
            aria-label="My Cart"
            className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white border border-gray-200 shadow-xs hover:border-orange-300 hover:bg-orange-50 text-gray-700 hover:text-orange-600 flex items-center justify-center transition-all duration-200 shrink-0"
          >
            <ShoppingCart size={17} className="sm:w-[20px] sm:h-[20px]" />

            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] sm:min-w-[20px] h-4 sm:h-5 px-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center ring-2 ring-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Authentication */}
          <Auth />
        </div>
      </div>

      {/* Search Bar (mobile) */}
      <div className="md:hidden px-2.5 sm:px-4 pb-2.5">
        {renderSearchForm()}
      </div>

      {/* Bottom soft border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </nav>
  );
};
