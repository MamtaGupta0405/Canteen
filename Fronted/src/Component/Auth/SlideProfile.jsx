import React, { useState, useEffect, useRef } from "react";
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
  ShoppingCart,
  BadgeCheck,
} from "lucide-react";

// Har item ka apna colour (Tailwind classes static hone chahiye)
const tones = {
  orange: {
    icon: "bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-orange-500/40",
    row: "hover:bg-orange-50",
    arrow: "group-hover:text-orange-500",
  },
  blue: {
    icon: "bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-blue-500/40",
    row: "hover:bg-blue-50",
    arrow: "group-hover:text-blue-500",
  },
  green: {
    icon: "bg-green-100 text-green-600 group-hover:bg-green-500 group-hover:text-white group-hover:shadow-green-500/40",
    row: "hover:bg-green-50",
    arrow: "group-hover:text-green-500",
  },
  rose: {
    icon: "bg-rose-100 text-rose-600 group-hover:bg-rose-500 group-hover:text-white group-hover:shadow-rose-500/40",
    row: "hover:bg-rose-50",
    arrow: "group-hover:text-rose-500",
  },
  violet: {
    icon: "bg-violet-100 text-violet-600 group-hover:bg-violet-500 group-hover:text-white group-hover:shadow-violet-500/40",
    row: "hover:bg-violet-50",
    arrow: "group-hover:text-violet-500",
  },
  amber: {
    icon: "bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-amber-500/40",
    row: "hover:bg-amber-50",
    arrow: "group-hover:text-amber-500",
  },
  cyan: {
    icon: "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white group-hover:shadow-cyan-500/40",
    row: "hover:bg-cyan-50",
    arrow: "group-hover:text-cyan-500",
  },
  indigo: {
    icon: "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white group-hover:shadow-indigo-500/40",
    row: "hover:bg-indigo-50",
    arrow: "group-hover:text-indigo-500",
  },
};

export const SlideProfile = () => {
  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Menu khula ho to: kahin bhi click / Escape / scroll -> band
  useEffect(() => {
    if (!open) return;

    const onClick = (e) => {
      // Profile button ka apna toggle hai, usse ignore karo
      if (buttonRef.current && buttonRef.current.contains(e.target)) return;
      setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onScroll = () => setOpen(false);

    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  if (!isAuthorized || !user) return null;

  const role = user.role;

  // Role Based Menu (tone = us item ka colour)
  const roleData = {
    student: {
      title: "Student",
      color: "orange",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "orange",
        },
        { name: "My Orders", icon: ShoppingBag, path: "/orders", tone: "blue" },
        { name: "My Cart", icon: ShoppingCart, path: "/MyCart", tone: "green" },
        { name: "Favorites", icon: Heart, path: "/favorites", tone: "rose" },
      ],
    },

    staff: {
      title: "Staff",
      color: "blue",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "orange",
        },
        { name: "My Orders", icon: ShoppingBag, path: "/orders", tone: "blue" },
        { name: "My Cart", icon: ShoppingCart, path: "/MyCart", tone: "green" },
        { name: "Favorites", icon: Heart, path: "/favorites", tone: "rose" },
      ],
    },

    "canteen owner": {
      title: "Canteen Owner",
      color: "green",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "orange",
        },
        {
          name: "Manage Food",
          icon: Utensils,
          path: "/manage-food",
          tone: "rose",
        },
        {
          name: "Manage Orders",
          icon: ClipboardList,
          path: "/manage-orders",
          tone: "blue",
        },
        {
          name: "Dashboard",
          icon: LayoutDashboard,
          path: "/DashBoard",
          tone: "violet",
        },
      ],
    },

    admin: {
      title: "Admin",
      color: "purple",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "orange",
        },
        {
          name: "Dashboard",
          icon: LayoutDashboard,
          path: "/dashboard",
          tone: "violet",
        },
        {
          name: "Manage Users",
          icon: Users,
          path: "/manage-users",
          tone: "cyan",
        },
        {
          name: "Manage Products",
          icon: Package,
          path: "/manage-products",
          tone: "amber",
        },
        {
          name: "Manage Orders",
          icon: ClipboardList,
          path: "/manage-orders",
          tone: "blue",
        },
        { name: "Settings", icon: Settings, path: "/settings", tone: "indigo" },
      ],
    },
  };

  const currentRole = roleData[role];

  if (!currentRole) return null;

  // Role ke hisaab se header / avatar colours
  const themeClasses = {
    orange: {
      avatar: "from-orange-500 to-amber-500",
      shadow: "shadow-orange-500/40",
      header: "from-orange-100 via-amber-50 to-white",
      blob: "bg-orange-300/50",
      chip: "bg-orange-500 text-white",
      border: "border-orange-300",
      bar: "from-orange-500 via-amber-400 to-rose-500",
      text: "text-orange-600",
    },
    blue: {
      avatar: "from-blue-600 to-cyan-500",
      shadow: "shadow-blue-500/40",
      header: "from-blue-100 via-cyan-50 to-white",
      blob: "bg-blue-300/50",
      chip: "bg-blue-500 text-white",
      border: "border-blue-300",
      bar: "from-blue-500 via-cyan-400 to-indigo-500",
      text: "text-blue-600",
    },
    green: {
      avatar: "from-green-600 to-emerald-500",
      shadow: "shadow-green-500/40",
      header: "from-green-100 via-emerald-50 to-white",
      blob: "bg-green-300/50",
      chip: "bg-green-500 text-white",
      border: "border-green-300",
      bar: "from-green-500 via-emerald-400 to-teal-500",
      text: "text-green-600",
    },
    purple: {
      avatar: "from-purple-600 to-indigo-500",
      shadow: "shadow-purple-500/40",
      header: "from-purple-100 via-indigo-50 to-white",
      blob: "bg-purple-300/50",
      chip: "bg-purple-500 text-white",
      border: "border-purple-300",
      bar: "from-purple-500 via-fuchsia-400 to-indigo-500",
      text: "text-purple-600",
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
      <style>{`
        .sp-menu {
          transform-origin: top right;
          animation: spMenu .32s cubic-bezier(.2,1.1,.3,1) both;
        }
        @keyframes spMenu {
          from { opacity: 0; transform: translateY(-10px) scale(.92); }
          to { opacity: 1; transform: none; }
        }

        .sp-item {
          opacity: 0;
          animation: spItem .4s cubic-bezier(.2,.7,.2,1) forwards;
          animation-delay: var(--d, 0ms);
        }
        @keyframes spItem {
          from { opacity: 0; transform: translateX(16px); }
          to { opacity: 1; transform: none; }
        }

        .sp-bar {
          background-size: 200% 100%;
          animation: spBar 3s linear infinite;
        }
        @keyframes spBar { to { background-position: 200% 0; } }

        .sp-online { animation: spPing 2.2s ease-out infinite; }
        @keyframes spPing {
          0% { transform: scale(1); opacity: .7; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        .sp-blob { animation: spBlob 7s ease-in-out infinite; }
        @keyframes spBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-14px,10px) scale(1.15); }
        }

        @media (prefers-reduced-motion: reduce) {
          .sp-menu, .sp-item { animation: none; opacity: 1; transform: none; }
          .sp-bar, .sp-online, .sp-blob { animation: none; }
        }
      `}</style>

      {/* Profile Button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`group flex items-center gap-2 sm:gap-2.5 bg-white border ${
          open
            ? `${theme.border} shadow-lg`
            : "border-gray-200 hover:border-gray-300 hover:shadow-md"
        } pl-1.5 pr-2 sm:pr-3 py-1.5 rounded-full transition-all duration-200 active:scale-[0.97]`}
      >
        <span className="relative">
          <span
            className={`w-9 h-9 bg-gradient-to-br ${theme.avatar} rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md ${theme.shadow} group-hover:scale-105 transition-transform`}
          >
            {firstLetter}
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
            <span className="sp-online absolute inline-flex h-full w-full rounded-full bg-green-400" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
          </span>
        </span>

        <span className="hidden sm:block text-left max-w-[120px]">
          <span className="block font-semibold text-sm text-gray-900 truncate leading-tight">
            {user.name}
          </span>
          <span className="block text-xs text-gray-500 capitalize truncate">
            {role}
          </span>
        </span>

        <ChevronDown
          size={16}
          className={`transition-all duration-300 ${
            open ? `rotate-180 ${theme.text}` : "text-gray-400"
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="menu"
          className="sp-menu absolute right-0 top-[calc(100%+12px)] w-[min(310px,calc(100vw-24px))] z-50"
        >
          {/* Pointer arrow */}
          <span className="absolute -top-1.5 right-6 z-10 w-3.5 h-3.5 rotate-45 bg-white border-l border-t border-gray-200 rounded-tl-sm" />

          <div className="relative bg-white rounded-3xl border border-gray-200 shadow-2xl shadow-gray-900/15 overflow-hidden">
            {/* Animated colourful line */}
            <div
              className={`sp-bar h-1.5 w-full bg-gradient-to-r ${theme.bar}`}
            />

            {/* User info (halka rang-birangi header) */}
            <div
              className={`relative overflow-hidden flex items-center gap-3.5 px-4 pt-4 pb-4 bg-gradient-to-br ${theme.header}`}
            >
              <div
                className={`sp-blob absolute -top-10 -right-8 w-32 h-32 rounded-full blur-2xl ${theme.blob}`}
              />

              <div
                className={`relative w-14 h-14 shrink-0 bg-gradient-to-br ${theme.avatar} rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold shadow-lg ${theme.shadow} ring-4 ring-white -rotate-3`}
              >
                {firstLetter}
              </div>

              <div className="relative min-w-0 flex-1">
                <p className="font-extrabold text-gray-900 truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-xs text-gray-600 truncate mt-0.5">
                  {user.email}
                </p>
                <span
                  className={`inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm ${theme.chip}`}
                >
                  <BadgeCheck size={12} />
                  {currentRole.title}
                </span>
              </div>
            </div>

            {/* Links */}
            <div className="p-2 max-h-[320px] overflow-y-auto">
              {currentRole.menus.map((menu, i) => {
                const Icon = menu.icon;
                const tone = tones[menu.tone] || tones.orange;

                return (
                  <button
                    key={menu.path + menu.name}
                    role="menuitem"
                    onClick={() => handleNavigate(menu.path)}
                    style={{ "--d": `${70 + i * 50}ms` }}
                    className={`sp-item group w-full flex items-center gap-3 px-2.5 py-2 rounded-2xl text-gray-700 transition-all duration-200 hover:translate-x-1 ${tone.row}`}
                  >
                    <span
                      className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center shadow-sm transition-all duration-200 group-hover:rotate-6 group-hover:shadow-lg ${tone.icon}`}
                    >
                      <Icon size={17} />
                    </span>

                    <span className="flex-1 text-left text-sm font-semibold">
                      {menu.name}
                    </span>

                    <ChevronRight
                      size={16}
                      className={`text-gray-300 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ${tone.arrow}`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="h-px bg-gray-100 mx-4" />

            {/* Logout */}
            <div className="p-2">
              <button
                onClick={handleLogout}
                role="menuitem"
                style={{ "--d": `${70 + currentRole.menus.length * 50}ms` }}
                className="sp-item group w-full flex items-center gap-3 px-2.5 py-2 rounded-2xl bg-red-50 text-red-600 hover:bg-gradient-to-r hover:from-red-500 hover:to-rose-500 hover:text-white hover:shadow-lg hover:shadow-red-500/30 active:scale-[0.98] transition-all duration-200"
              >
                <span className="w-9 h-9 shrink-0 rounded-xl bg-red-100 text-red-500 flex items-center justify-center group-hover:bg-white/25 group-hover:text-white transition-colors">
                  <LogOut
                    size={17}
                    className="group-hover:-translate-x-0.5 transition-transform"
                  />
                </span>
                <span className="text-sm font-bold">Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
