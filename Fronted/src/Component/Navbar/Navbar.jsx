import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Utensils, ShoppingCart, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Auth } from "../Auth/Auth";
import { getCartThunk } from "../../Store/AddToCard/CartApi";

export const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const { cart } = useSelector((state) => state.CardReducer);
  const { isAuthorized } = useSelector((state) => state.userReducer);

  // Cart count badge ke liye cart load karo
  useEffect(() => {
    if (isAuthorized) {
      dispatch(getCartThunk());
    }
  }, [dispatch, isAuthorized]);

  // /search page pe URL ke ?q= ko input mein dikhao (refresh / back pe bhi),
  // aur dusre page pe jaane par input khaali kar do
  useEffect(() => {
    if (location.pathname === "/search") {
      setSearch(new URLSearchParams(location.search).get("q") || "");
    } else {
      setSearch("");
    }
  }, [location.pathname, location.search]);

  // Scroll par navbar ka look thoda change hota hai
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = isAuthorized ? cart?.length || 0 : 0;

  // Enter ya Search button / icon click -> /search?q=...
  const handleSearch = (e) => {
    e.preventDefault();

    const query = search.trim();
    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  // NOTE: component nahi, normal function hai -> input ka focus nahi jaata
  const renderSearchForm = (className = "") => (
    <form
      onSubmit={handleSearch}
      className={`group flex items-center bg-white rounded-xl pl-4 pr-1.5 py-1.5 border border-gray-200 shadow-sm transition-all duration-200 hover:border-gray-300 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 ${className}`}
    >
      {/* Search icon pe click karne par bhi search hoga */}
      <button
        type="submit"
        aria-label="Search"
        className="shrink-0 text-gray-400 group-focus-within:text-orange-500 transition-colors"
      >
        <Search size={18} />
      </button>

      <input
        type="text"
        placeholder="Search food, snacks, drinks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-transparent outline-none px-3 py-1 text-sm text-gray-800 placeholder:text-gray-400"
      />

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="p-1.5 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      )}

      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all ml-1"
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
          : "bg-white/80"
      }`}
    >
      {/* Top accent line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-3 shrink-0">
          <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/30 transition-transform duration-300 group-hover:scale-105">
            <Utensils size={21} className="text-white" />
          </div>

          <div className="leading-none">
            <h1 className="text-xl sm:text-[22px] font-extrabold tracking-tight text-gray-900">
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
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Cart */}
          <Link
            to="/MyCart"
            aria-label="My Cart"
            className="relative w-11 h-11 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-orange-300 hover:bg-orange-50 text-gray-700 hover:text-orange-600 flex items-center justify-center transition-all duration-200"
          >
            <ShoppingCart size={20} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1.5 rounded-full bg-orange-500 text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Authentication */}
          <Auth />
        </div>
      </div>

      {/* Search Bar (mobile) */}
      <div className="md:hidden px-4 pb-3">{renderSearchForm()}</div>

      {/* Bottom soft border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </nav>
  );
};
