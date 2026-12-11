import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutThunk } from "../../Store/User/UserApi";

import {
  UserRound,
  ChevronDown,
  ChevronRight,
  ShoppingBag,
  Heart,
  LogOut,
  LayoutDashboard,
  Users,
  Package,
  Settings,
  Utensils,
  ClipboardList,
  Coffee,
  ShoppingCart,
  BadgeCheck,
} from "lucide-react";

export const SlideProfile = () => {
  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Escape dabane par menu band ho jaye
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!isAuthorized || !user) return null;

  const role = user.role;

  // Role Based Menu
  const roleData = {
    student: {
      title: "Student",
      color: "orange",
      menus: [
        { name: "My Profile", icon: UserRound, path: "/profile" },
        { name: "My Orders", icon: ShoppingBag, path: "/orders" },
        { name: "My Cart", icon: ShoppingCart, path: "/MyCart" },
        { name: "Favorites", icon: Heart, path: "/favorites" },
      ],
    },

    staff: {
      title: "Staff",
      color: "blue",
      menus: [
        { name: "My Profile", icon: UserRound, path: "/profile" },
        { name: "My Orders", icon: ShoppingBag, path: "/orders" },
        { name: "My Cart", icon: ShoppingCart, path: "/MyCart" },
        { name: "Favorites", icon: Heart, path: "/favorites" },
      ],
    },

    "canteen owner": {
      title: "Canteen Owner",
      color: "green",
      menus: [
        { name: "My Profile", icon: UserRound, path: "/profile" },
        { name: "Manage Food", icon: Utensils, path: "/manage-food" },
        { name: "Manage Orders", icon: ClipboardList, path: "/manage-orders" },
        { name: "Dashboard", icon: LayoutDashboard, path: "/DashBoard" },
      ],
    },

    admin: {
      title: "Admin",
      color: "purple",
      menus: [
        { name: "My Profile", icon: UserRound, path: "/profile" },
        { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { name: "Manage Users", icon: Users, path: "/manage-users" },
        { name: "Manage Products", icon: Package, path: "/manage-products" },
        { name: "Manage Orders", icon: ClipboardList, path: "/manage-orders" },
        { name: "Settings", icon: Settings, path: "/settings" },
      ],
    },
  };

  const currentRole = roleData[role];

  if (!currentRole) return null;

  // Theme Colors
  const themeClasses = {
    orange: {
      avatar: "from-orange-500 to-amber-500",
      ring: "ring-orange-200",
      soft: "bg-orange-50",
      border: "border-orange-100",
      text: "text-orange-600",
      hover: "hover:bg-orange-50",
      iconHover: "group-hover:bg-orange-100 group-hover:text-orange-600",
      badge: "bg-orange-50 text-orange-700 border-orange-100",
      focus: "hover:border-orange-300",
    },

    blue: {
      avatar: "from-blue-600 to-cyan-500",
      ring: "ring-blue-200",
      soft: "bg-blue-50",
      border: "border-blue-100",
      text: "text-blue-600",
      hover: "hover:bg-blue-50",
      iconHover: "group-hover:bg-blue-100 group-hover:text-blue-600",
      badge: "bg-blue-50 text-blue-700 border-blue-100",
      focus: "hover:border-blue-300",
    },

    green: {
      avatar: "from-green-600 to-emerald-500",
      ring: "ring-green-200",
      soft: "bg-green-50",
      border: "border-green-100",
      text: "text-green-600",
      hover: "hover:bg-green-50",
      iconHover: "group-hover:bg-green-100 group-hover:text-green-600",
      badge: "bg-green-50 text-green-700 border-green-100",
      focus: "hover:border-green-300",
    },

    purple: {
      avatar: "from-purple-600 to-indigo-500",
      ring: "ring-purple-200",
      soft: "bg-purple-50",
      border: "border-purple-100",
      text: "text-purple-600",
      hover: "hover:bg-purple-50",
      iconHover: "group-hover:bg-purple-100 group-hover:text-purple-600",
      badge: "bg-purple-50 text-purple-700 border-purple-100",
      focus: "hover:border-purple-300",
    },
  };

  const theme = themeClasses[currentRole.color];

  const firstLetter = user.name?.charAt(0)?.toUpperCase() || "U";

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = () => {
    dispatch(logoutThunk());
    setOpen(false);
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center gap-2 sm:gap-3 bg-white border ${
          open ? `${theme.border} shadow-md` : "border-gray-200"
        } ${theme.focus} hover:shadow-md pl-1.5 pr-2 sm:pr-3 py-1.5 rounded-full transition-all duration-200`}
      >
        {/* Avatar */}
        <div
          className={`w-9 h-9 bg-gradient-to-br ${theme.avatar} rounded-full flex items-center justify-center text-white text-sm font-extrabold shadow-sm`}
        >
          {firstLetter}
        </div>

        {/* User Details */}
        <div className="hidden sm:block text-left max-w-[120px]">
          <p className="font-bold text-sm text-gray-900 truncate leading-tight">
            {user.name}
          </p>
          <p className="text-xs text-gray-500 capitalize truncate">{role}</p>
        </div>

        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform duration-200 ${
            open ? `rotate-180 ${theme.text}` : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <>
          {/* Outside Click */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

          <div
            role="menu"
            className="absolute right-0 top-[calc(100%+10px)] w-[min(320px,calc(100vw-24px))] bg-white rounded-3xl shadow-2xl shadow-gray-300/50 border border-gray-100 z-50 overflow-hidden"
          >
            {/* Profile Header */}
            <div className="flex items-center gap-3.5 p-5 pb-4">
              <div
                className={`w-14 h-14 shrink-0 bg-gradient-to-br ${theme.avatar} rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold shadow-md ring-4 ${theme.ring}`}
              >
                {firstLetter}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-base font-extrabold text-gray-900 truncate">
                  {user.name}
                </h2>
                <p className="text-xs text-gray-500 truncate mt-0.5">
                  {user.email}
                </p>
                <span
                  className={`inline-flex items-center gap-1 mt-2 px-2.5 py-1 border rounded-full text-[11px] font-bold ${theme.badge}`}
                >
                  <BadgeCheck size={12} />
                  {currentRole.title}
                </span>
              </div>
            </div>

            <div className="h-px bg-gray-100 mx-5" />

            {/* Role Based Menu */}
            <div className="p-3 space-y-0.5 max-h-[340px] overflow-y-auto">
              {currentRole.menus.map((menu) => {
                const Icon = menu.icon;

                return (
                  <button
                    key={menu.path + menu.name}
                    role="menuitem"
                    onClick={() => handleNavigate(menu.path)}
                    className={`group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 transition-colors duration-150 ${theme.hover}`}
                  >
                    <span
                      className={`w-9 h-9 shrink-0 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center transition-colors ${theme.iconHover}`}
                    >
                      <Icon size={18} />
                    </span>

                    <span className="font-semibold text-sm flex-1 text-left">
                      {menu.name}
                    </span>

                    <ChevronRight
                      size={16}
                      className="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition"
                    />
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-3 pt-0">
              <button
                onClick={handleLogout}
                role="menuitem"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-red-50 text-red-600 hover:bg-red-500 hover:text-white font-bold text-sm transition-all duration-200"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
