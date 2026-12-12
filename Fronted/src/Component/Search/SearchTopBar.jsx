import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Home, Search as SearchIcon, X } from "lucide-react";

export const SearchTopBar = () => {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const [text, setText] = useState(q);

  // Keep the input in sync with the URL
  useEffect(() => {
    setText(q);
  }, [q]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = text.trim();
    setParams(query ? { q: query } : {});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 flex items-center gap-2 sm:gap-3">
      <Link
        to="/"
        aria-label="Home"
        className="shrink-0 h-12 px-3 sm:px-5 inline-flex items-center gap-2 rounded-full bg-white border border-orange-100 shadow-sm font-bold text-sm text-gray-700 hover:bg-orange-500 hover:text-white transition-colors"
      >
        <Home size={19} />
        <span className="hidden sm:inline">Home</span>
      </Link>

      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex-1 min-w-0 h-12 flex items-center gap-2 rounded-full bg-white border border-orange-100 shadow-md pl-4 pr-1.5 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-100 transition"
      >
        <SearchIcon size={18} className="shrink-0 text-orange-500" />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search food, snacks, drinks..."
          aria-label="Search food"
          className="w-full min-w-0 bg-transparent outline-none text-sm"
        />
        {text && (
          <button
            type="button"
            onClick={() => setText("")}
            aria-label="Clear search"
            className="shrink-0 p-1.5 rounded-full text-gray-400 hover:bg-gray-100"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          aria-label="Search"
          className="shrink-0 h-9 px-3 sm:px-5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold"
        >
          <SearchIcon size={16} className="sm:hidden" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>
    </div>
  );
};