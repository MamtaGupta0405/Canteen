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
      className={`flex items-center bg-gray-100 rounded-full pl-4 pr-1.5 py-1.5 border border-transparent transition focus-within:bg-white focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-100 ${className}`}
    >
      {/* Search icon pe click karne par bhi search hoga */}
      <button
        type="submit"
        aria-label="Search"
        className="shrink-0 text-gray-400 hover:text-orange-500 transition"
      >
        <Search size={19} />
      </button>

      <input
        type="text"
        placeholder="Search food, snacks, drinks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-transparent outline-none px-3 text-sm text-gray-800 placeholder:text-gray-400"
      />

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="p-1 text-gray-400 hover:text-gray-600 transition"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}

      <button
        type="submit"
        className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md shadow-orange-200 transition ml-1"
      >
        Search
      </button>
    </form>
  );

  return (
    <nav className="w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-md shadow-orange-200">
            <Utensils size={22} className="text-white" />
          </div>

          <div className="leading-tight">
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              Campus<span className="text-orange-500">Bite</span>
            </h1>

            <p className="hidden sm:block text-[11px] text-gray-500 font-medium">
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
            className="relative w-11 h-11 rounded-full bg-gray-100 hover:bg-orange-50 text-gray-700 hover:text-orange-600 flex items-center justify-center transition"
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-orange-500 text-white text-[11px] font-extrabold flex items-center justify-center border-2 border-white">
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
    </nav>
  );
};
