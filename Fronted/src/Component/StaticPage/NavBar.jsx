import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Utensils,
  Home,
  Info,
  Phone,
  UtensilsCrossed,
  Menu,
  X,
} from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/contact", label: "Contact", icon: Phone },
  { to: "/", label: "Our Menu", icon: UtensilsCrossed },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
      isActive
        ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-300/50"
        : "text-[#5c3d28] hover:bg-orange-50 hover:text-orange-600"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-orange-100">
      <div className="max-w-7xl mx-auto h-[72px] px-4 sm:px-6 flex items-center justify-between">
        {/* Left: icon + logo */}
        <Link to="/" onClick={handleClick} className="group flex items-center gap-3">
          <span className="grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-300/50 group-hover:rotate-12 transition">
            <Utensils size={22} />
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-[#3b2416]">
            Campus<span className="text-orange-500">Bite</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={handleClick} className={linkClass}>
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden grid place-items-center w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 cursor-pointer"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile links */}
      {open && (
        <nav className="md:hidden border-t border-orange-100 px-4 py-3 space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={handleClick} className={linkClass}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};