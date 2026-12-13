import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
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

const tones = {
  tangerine: {
    icon: "bg-orange-500/12 text-orange-600 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white group-hover:shadow-orange-500/35",
    pill: "bg-orange-50/95 border-orange-200/70",
    arrow: "text-orange-500",
  },
  coral: {
    icon: "bg-rose-500/12 text-rose-600 group-hover:bg-gradient-to-br group-hover:from-rose-500 group-hover:to-pink-500 group-hover:text-white group-hover:shadow-rose-500/35",
    pill: "bg-rose-50/95 border-rose-200/70",
    arrow: "text-rose-500",
  },
  mint: {
    icon: "bg-emerald-500/12 text-emerald-600 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-teal-500 group-hover:text-white group-hover:shadow-emerald-500/35",
    pill: "bg-emerald-50/95 border-emerald-200/70",
    arrow: "text-emerald-500",
  },
  sky: {
    icon: "bg-sky-500/12 text-sky-600 group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-blue-500 group-hover:text-white group-hover:shadow-sky-500/35",
    pill: "bg-sky-50/95 border-sky-200/70",
    arrow: "text-sky-500",
  },
  plum: {
    icon: "bg-fuchsia-500/12 text-fuchsia-600 group-hover:bg-gradient-to-br group-hover:from-fuchsia-500 group-hover:to-purple-600 group-hover:text-white group-hover:shadow-fuchsia-500/35",
    pill: "bg-fuchsia-50/95 border-fuchsia-200/70",
    arrow: "text-fuchsia-500",
  },
  honey: {
    icon: "bg-amber-500/12 text-amber-600 group-hover:bg-gradient-to-br group-hover:from-amber-500 group-hover:to-yellow-500 group-hover:text-white group-hover:shadow-amber-500/35",
    pill: "bg-amber-50/95 border-amber-200/70",
    arrow: "text-amber-500",
  },
  teal: {
    icon: "bg-teal-500/12 text-teal-600 group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-cyan-500 group-hover:text-white group-hover:shadow-teal-500/35",
    pill: "bg-teal-50/95 border-teal-200/70",
    arrow: "text-teal-500",
  },
  berry: {
    icon: "bg-indigo-500/12 text-indigo-600 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-violet-500 group-hover:text-white group-hover:shadow-indigo-500/35",
    pill: "bg-indigo-50/95 border-indigo-200/70",
    arrow: "text-indigo-500",
  },
};

export const SlideProfile = () => {
  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!open) {
      setHoveredIdx(null);
      return;
    }

    const onClick = (e) => {
      if (
        (buttonRef.current && buttonRef.current.contains(e.target)) ||
        (menuRef.current && menuRef.current.contains(e.target))
      ) {
        return;
      }
      setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onScroll = (e) => {
      if (menuRef.current && menuRef.current.contains(e.target)) return;
      setOpen(false);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, [open]);

  if (!isAuthorized || !user) return null;

  const role = user.role?.toLowerCase();

  const roleData = {
    student: {
      title: "Student",
      color: "sunset",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "tangerine",
        },
        { name: "My Orders", icon: ShoppingBag, path: "/orders", tone: "sky" },
        { name: "My Cart", icon: ShoppingCart, path: "/MyCart", tone: "mint" },
        { name: "Favorites", icon: Heart, path: "/favorites", tone: "coral" },
      ],
    },
    staff: {
      title: "Staff",
      color: "coral",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "tangerine",
        },
        { name: "My Orders", icon: ShoppingBag, path: "/orders", tone: "sky" },
        { name: "My Cart", icon: ShoppingCart, path: "/MyCart", tone: "mint" },
        { name: "Favorites", icon: Heart, path: "/favorites", tone: "coral" },
      ],
    },
    "canteen owner": {
      title: "Canteen Owner",
      color: "mint",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "tangerine",
        },
        {
          name: "Manage Food",
          icon: Utensils,
          path: "/manage-food",
          tone: "coral",
        },
        {
          name: "Manage Orders",
          icon: ClipboardList,
          path: "/manage-orders",
          tone: "sky",
        },
        {
          name: "Dashboard",
          icon: LayoutDashboard,
          path: "/DashBoard",
          tone: "plum",
        },
      ],
    },
    admin: {
      title: "Admin",
      color: "berry",
      menus: [
        {
          name: "My Profile",
          icon: UserRound,
          path: "/profile",
          tone: "tangerine",
        },
        {
          name: "Dashboard",
          icon: LayoutDashboard,
          path: "/dashboard",
          tone: "plum",
        },
        {
          name: "Manage Users",
          icon: Users,
          path: "/manage-users",
          tone: "teal",
        },
        {
          name: "Manage Products",
          icon: Package,
          path: "/manage-products",
          tone: "honey",
        },
        {
          name: "Manage Orders",
          icon: ClipboardList,
          path: "/manage-orders",
          tone: "sky",
        },
        { name: "Settings", icon: Settings, path: "/settings", tone: "berry" },
      ],
    },
  };

  const currentRole = roleData[role];
  if (!currentRole) return null;

  const themeClasses = {
    sunset: {
      avatar: "from-[#FF6B00] via-[#FF4D4D] to-[#F43F5E]",
      shadow: "shadow-orange-500/35",
      aura: "bg-orange-500/30",
      header: "from-[#FFF3E6] via-[#FFF0F3] to-white",
      blob: "bg-orange-300/45",
      blob2: "bg-rose-300/35",
      chip: "bg-gradient-to-r from-[#FF6B00] to-[#F43F5E] text-white",
      border: "border-orange-300 ring-4 ring-orange-500/10",
      bar: "from-[#FF6B00] via-[#F43F5E] to-[#F59E0B]",
      pointer: "from-[#FF6B00] to-[#F43F5E]",
      text: "text-orange-600",
    },
    coral: {
      avatar: "from-[#F43F5E] via-[#FF5E3A] to-[#FF9500]",
      shadow: "shadow-rose-500/35",
      aura: "bg-rose-500/30",
      header: "from-[#FFF1F2] via-[#FFF7ED] to-white",
      blob: "bg-rose-300/45",
      blob2: "bg-amber-300/35",
      chip: "bg-gradient-to-r from-[#F43F5E] to-[#FF6B00] text-white",
      border: "border-rose-300 ring-4 ring-rose-500/10",
      bar: "from-[#F43F5E] via-[#FF6B00] to-[#FBBF24]",
      pointer: "from-[#F43F5E] to-[#FF6B00]",
      text: "text-rose-600",
    },
    mint: {
      avatar: "from-[#059669] via-[#10B981] to-[#14B8A6]",
      shadow: "shadow-emerald-500/35",
      aura: "bg-emerald-500/30",
      header: "from-[#ECFDF5] via-[#F0FDFA] to-white",
      blob: "bg-emerald-300/45",
      blob2: "bg-teal-300/35",
      chip: "bg-gradient-to-r from-[#059669] to-[#0D9488] text-white",
      border: "border-emerald-300 ring-4 ring-emerald-500/10",
      bar: "from-[#10B981] via-[#14B8A6] to-[#F59E0B]",
      pointer: "from-[#10B981] to-[#14B8A6]",
      text: "text-emerald-600",
    },
    berry: {
      avatar: "from-[#7C3AED] via-[#C026D3] to-[#F43F5E]",
      shadow: "shadow-fuchsia-500/35",
      aura: "bg-fuchsia-500/30",
      header: "from-[#FAF5FF] via-[#FDF2F8] to-white",
      blob: "bg-fuchsia-300/45",
      blob2: "bg-purple-300/35",
      chip: "bg-gradient-to-r from-[#7C3AED] to-[#DB2777] text-white",
      border: "border-fuchsia-300 ring-4 ring-fuchsia-500/10",
      bar: "from-[#7C3AED] via-[#DB2777] to-[#FF6B00]",
      pointer: "from-[#7C3AED] to-[#DB2777]",
      text: "text-fuchsia-600",
    },
  };

  const theme = themeClasses[currentRole.color];
  const firstLetter = user.name?.charAt(0)?.toUpperCase() || "U";

  // Active route index for default highlight
  const activeRouteIdx = currentRole.menus.findIndex(
    (m) => m.path.toLowerCase() === location.pathname.toLowerCase(),
  );
  const highlightIdx =
    hoveredIdx !== null
      ? hoveredIdx
      : activeRouteIdx !== -1
        ? activeRouteIdx
        : null;
  const activeTone =
    highlightIdx !== null
      ? tones[currentRole.menus[highlightIdx]?.tone] || tones.tangerine
      : tones.tangerine;

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = () => {
    dispatch(logoutThunk());
    setOpen(false);
  };

  return (
    <div className="relative select-none">
      <style>{`
        /* 1. Elastic Dropdown Pop-Open */
        .sp-menu {
          transform-origin: top right;
          animation: spMenu 0.38s cubic-bezier(0.22, 1.18, 0.36, 1) both;
        }
        @keyframes spMenu {
          0% {
            opacity: 0;
            transform: translateY(-12px) scale(0.92);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* 2. Staggered Wave Item Reveal */
        .sp-item {
          opacity: 0;
          animation: spItem 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: var(--d, 0ms);
        }
        @keyframes spItem {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* 3. Jelly Bounce on Icon Hover (Zero Rotation!) */
        .group:hover .sp-jelly {
          animation: spJelly 0.45s cubic-bezier(0.25, 1, 0.5, 1);
        }
        @keyframes spJelly {
          0%   { transform: scale(1, 1); }
          30%  { transform: scale(1.18, 0.88); }
          55%  { transform: scale(0.94, 1.1); }
          75%  { transform: scale(1.06, 0.96); }
          100% { transform: scale(1.05, 1.05); }
        }

        /* 4. Top Ribbon Shimmer Flow */
        .sp-bar {
          background-size: 200% 100%;
          animation: spBar 2.6s linear infinite;
        }
        @keyframes spBar {
          to { background-position: 200% 0; }
        }

        /* 5. Live Status Radar Pulse */
        .sp-online {
          animation: spPing 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes spPing {
          0%   { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2.4); opacity: 0; }
        }

        /* 6. Breathing Avatar Aura */
        .sp-aura {
          animation: spAura 3s ease-in-out infinite;
        }
        @keyframes spAura {
          0%, 100% { transform: scale(0.95); opacity: 0.45; }
          50%      { transform: scale(1.12); opacity: 0.75; }
        }

        /* 7. Header Light Beam Sweep */
        .sp-shimmer::after {
          content: "";
          position: absolute;
          inset: 0;
          transform: translateX(-100%);
          background: linear-gradient(
            100deg,
            transparent 20%,
            rgba(255, 255, 255, 0.65) 50%,
            transparent 80%
          );
          animation: spShimmer 4.2s ease-in-out infinite;
        }
        @keyframes spShimmer {
          0%, 60% { transform: translateX(-100%); }
          100%    { transform: translateX(100%); }
        }

        /* 8. Avatar Elastic Pop */
        .sp-avatar-pop {
          animation: spAvatarPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        @keyframes spAvatarPop {
          0%   { opacity: 0; transform: scale(0.65); }
          100% { opacity: 1; transform: scale(1); }
        }

        .sp-scroll::-webkit-scrollbar { width: 4px; }
        .sp-scroll::-webkit-scrollbar-track { background: transparent; }
        .sp-scroll::-webkit-scrollbar-thumb { background: rgba(244, 63, 94, 0.25); border-radius: 99px; }

        @media (prefers-reduced-motion: reduce) {
          .sp-menu, .sp-item, .sp-avatar-pop { animation: none; opacity: 1; transform: none; }
          .sp-bar, .sp-online, .sp-aura, .sp-shimmer::after { animation: none; }
        }
      `}</style>

      {/* Profile Pill Button */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`group flex items-center gap-2 sm:gap-2.5 bg-white border ${
          open
            ? `${theme.border} shadow-lg`
            : "border-gray-200/90 hover:border-orange-300/90 hover:shadow-md"
        } pl-1.5 pr-2.5 sm:pr-3.5 py-1.5 rounded-full transition-all duration-200 active:scale-[0.97] cursor-pointer`}
      >
        <span className="relative">
          <span
            className={`w-9 h-9 bg-gradient-to-br ${theme.avatar} rounded-full flex items-center justify-center text-white text-sm font-extrabold shadow-md ${theme.shadow} ring-2 ring-white group-hover:scale-105 transition-transform duration-200`}
          >
            {firstLetter}
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
            <span className="sp-online absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 border-2 border-white" />
          </span>
        </span>

        <span className="hidden sm:block text-left max-w-[125px]">
          <span className="block font-bold text-sm text-gray-900 capitalize truncate leading-tight">
            {user.name}
          </span>
          <span className="block text-[11px] font-medium text-gray-500 capitalize truncate">
            {role}
          </span>
        </span>

        <ChevronDown
          size={16}
          strokeWidth={2.5}
          className={`transition-transform duration-300 ${
            open
              ? `rotate-180 ${theme.text}`
              : "text-gray-400 group-hover:text-gray-700"
          }`}
        />
      </button>

      {/* Dropdown Popover */}
      {open && (
        <div
          ref={menuRef}
          role="menu"
          className="sp-menu absolute right-0 top-[calc(100%+12px)] w-[min(320px,calc(100vw-24px))] z-50"
        >
          {/* Theme-Matched Pointer Arrow */}
          <span
            className={`sp-bar absolute -top-1.5 right-6 z-10 w-3.5 h-3.5 rotate-45 bg-gradient-to-br ${theme.pointer} rounded-tl-xs shadow-xs`}
          />

          <div className="relative bg-white rounded-[28px] border border-gray-200/80 shadow-[0_24px_60px_-12px_rgba(244,63,94,0.18),0_12px_28px_-8px_rgba(15,23,42,0.1)] overflow-hidden">
            {/* Animated Top Gradient Ribbon */}
            <div
              className={`sp-bar h-1.5 w-full bg-gradient-to-r ${theme.bar}`}
            />

            {/* Header Card with Shimmer & Breathing Avatar Aura */}
            <div
              className={`sp-shimmer relative overflow-hidden flex items-center gap-3.5 px-4 pt-4.5 pb-4 bg-gradient-to-br ${theme.header} border-b border-gray-100`}
            >
              {/* Avatar + Breathing Glow */}
              <div className="relative shrink-0">
                <div
                  className={`sp-aura absolute -inset-1 rounded-2xl blur-md ${theme.aura}`}
                />
                <div
                  className={`sp-avatar-pop relative w-14 h-14 bg-gradient-to-br ${theme.avatar} rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg ${theme.shadow} ring-4 ring-white`}
                >
                  {firstLetter}
                </div>
              </div>

              <div className="relative min-w-0 flex-1">
                <p className="font-extrabold text-[15px] text-gray-900 capitalize truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 truncate mt-0.5">
                  {user.email}
                </p>
                <span
                  className={`inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-xs ${theme.chip}`}
                >
                  <BadgeCheck size={12} />
                  {currentRole.title}
                </span>
              </div>
            </div>

            {/* Menu Items with Magnetic Sliding Pill */}
            <div
              onMouseLeave={() => setHoveredIdx(null)}
              className="sp-scroll relative p-2.5 max-h-[320px] overflow-y-auto"
            >
              {/* Smooth Sliding Background Pill */}
              {highlightIdx !== null && (
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateY(${highlightIdx * 56}px)`,
                  }}
                  className={`pointer-events-none absolute left-2.5 right-2.5 top-2.5 h-[52px] rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${activeTone.pill}`}
                />
              )}

              <div className="relative space-y-1">
                {currentRole.menus.map((menu, i) => {
                  const Icon = menu.icon;
                  const tone = tones[menu.tone] || tones.tangerine;
                  const isHighlighted = highlightIdx === i;

                  return (
                    <button
                      key={menu.path + menu.name}
                      type="button"
                      role="menuitem"
                      onMouseEnter={() => setHoveredIdx(i)}
                      onClick={() => handleNavigate(menu.path)}
                      style={{ "--d": `${50 + i * 45}ms` }}
                      className="sp-item group relative w-full h-[52px] flex items-center gap-3 px-3 rounded-2xl text-gray-700 active:scale-[0.98] transition-transform duration-150 cursor-pointer"
                    >
                      <span
                        className={`sp-jelly w-9 h-9 shrink-0 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:shadow-md ${tone.icon}`}
                      >
                        <Icon size={17} strokeWidth={2.2} />
                      </span>

                      <span
                        className={`flex-1 text-left text-[13.5px] font-semibold transition-colors duration-200 ${
                          isHighlighted
                            ? "text-gray-950 font-bold"
                            : "text-gray-800"
                        }`}
                      >
                        {menu.name}
                      </span>

                      <ChevronRight
                        size={16}
                        strokeWidth={2.4}
                        className={`transition-all duration-200 ${
                          isHighlighted
                            ? `opacity-100 translate-x-0 ${tone.arrow}`
                            : "text-gray-300 opacity-0 -translate-x-1.5"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-gray-200/80 to-transparent mx-4" />

            {/* Logout Button with Glossy Shine Sweep */}
            <div className="p-2.5">
              <button
                type="button"
                onClick={handleLogout}
                role="menuitem"
                style={{ "--d": `${50 + currentRole.menus.length * 45}ms` }}
                className="sp-item group relative overflow-hidden w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 text-rose-600 hover:from-[#FF512F] hover:to-[#F43F5E] hover:text-white hover:shadow-lg hover:shadow-rose-500/30 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                {/* Glossy Light Sweep */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                <span className="sp-jelly relative w-9 h-9 shrink-0 rounded-xl bg-white text-rose-500 shadow-2xs flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-colors duration-200">
                  <LogOut size={17} strokeWidth={2.2} />
                </span>
                <span className="relative text-[13.5px] font-bold">Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
