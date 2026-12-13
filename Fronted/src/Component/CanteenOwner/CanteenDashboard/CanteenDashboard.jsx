import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  getDailyDashboardStatsThunk,
  getMonthlyDashboardStatsThunk,
} from "../../../Store/CanteenOwner/CanteenDashboard/CanteenDashboardApi";

import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";

import {
  LayoutDashboard,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  CalendarDays,
  RefreshCw,
  Trophy,
  AlertCircle,
  BarChart3,
  Sparkles,
  ArrowUpRight,
  Flame,
  Activity,
  AreaChart as AreaIcon,
  ArrowLeft,
  Home,
  ChevronRight,
} from "lucide-react";

const HOME_PATH = "/";

/* ============ GLOBAL STYLES + NEXT-LEVEL ANIMATIONS ============ */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .cd-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
  .cd-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

  @keyframes cdHeroDrop {
    0%   { opacity: 0; transform: translateY(-28px) scale(.97); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes cdFadeUp {
    0%   { opacity: 0; transform: translateY(32px) scale(.96); }
    70%  { opacity: 1; transform: translateY(-4px) scale(1.008); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes cdFloatY {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-8px) rotate(4deg); }
  }
  @keyframes cdBlobOrbit {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(55px, -35px) scale(1.14); }
    66%      { transform: translate(-35px, 45px) scale(.92); }
  }
  @keyframes cdRingPulse {
    0%   { transform: scale(0.95); opacity: .75; }
    100% { transform: scale(2.45); opacity: 0; }
  }
  @keyframes cdShimmer {
    0%   { background-position: -800px 0; }
    100% { background-position: 800px 0; }
  }
  @keyframes cdGradientFlow {
    0%, 100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
  }
  @keyframes cdSweep {
    0%   { transform: translateX(-140%) skewX(-22deg); }
    100% { transform: translateX(350%) skewX(-22deg); }
  }
  @keyframes cdChartReveal {
    from { opacity: 0; transform: translateY(14px) scale(.985); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .cd-hero-drop  { animation: cdHeroDrop .7s cubic-bezier(.16, 1, .3, 1) both; }
  .cd-fade-up    { animation: cdFadeUp .7s cubic-bezier(.16, 1, .3, 1) both; }
  .cd-float      { animation: cdFloatY 4s ease-in-out infinite; }
  .cd-blob       { animation: cdBlobOrbit 16s ease-in-out infinite; }
  .cd-ring       { animation: cdRingPulse 2.2s cubic-bezier(0, 0, 0.2, 1) infinite; }
  .cd-gradient   { background-size: 200% 200%; animation: cdGradientFlow 6s ease infinite; }
  .cd-chart-in   { animation: cdChartReveal .55s cubic-bezier(.16, 1, .3, 1) both; }

  .cd-skeleton {
    background: linear-gradient(90deg, #fff7ed 25%, #ffedd5 45%, #fff7ed 65%);
    background-size: 800px 100%;
    animation: cdShimmer 1.5s infinite linear;
  }

  .cd-shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
    transform: translateX(-140%) skewX(-22deg);
    pointer-events: none;
  }
  .cd-shine:hover::after { animation: cdSweep .85s ease; }

  .cd-auto-sweep::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 28%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.14), transparent);
    transform: translateX(-140%) skewX(-22deg);
    animation: cdSweep 5s ease-in-out infinite;
    pointer-events: none;
  }

  .cd-grid-pattern {
    background-size: 28px 28px;
    background-image: 
      linear-gradient(to right, rgba(249, 115, 22, 0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(249, 115, 22, 0.06) 1px, transparent 1px);
    mask-image: radial-gradient(ellipse at top, black 25%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse at top, black 25%, transparent 75%);
  }
`;

/* ============ COUNT UP HOOK ============ */
const useCountUp = (target, duration = 950) => {
  const [value, setValue] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const from = prev.current;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(from + (target - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = target;
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
};

/* ============ INTERACTIVE 3D SPOTLIGHT STAT CARD ============ */
const SpotlightStatCard = ({ card, index }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const Icon = card.icon;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="cd-fade-up group relative overflow-hidden rounded-[1.8rem] p-6 bg-white/95 backdrop-blur-xl border border-orange-100/90 shadow-[0_10px_30px_rgba(249,115,22,0.06)] hover:shadow-[0_22px_45px_rgba(249,115,22,0.16)] hover:-translate-y-1.5 transition-all duration-400"
      style={{ animationDelay: `${0.1 + index * 0.08}s` }}
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[1.8rem] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, ${card.spotlightColor}, transparent 75%)`,
        }}
      />

      {/* Ambient Corner Glow */}
      <div
        className={`absolute -right-12 -top-12 w-36 h-36 rounded-full ${card.blob} opacity-45 blur-2xl group-hover:opacity-80 group-hover:scale-125 transition-all duration-500`}
      />

      {/* Top Gradient Accent Bar */}
      <div
        className={`absolute top-0 left-7 right-7 h-[3px] rounded-b-full bg-gradient-to-r ${card.iconBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-gray-400 uppercase tracking-widest">
            {card.label}
          </span>

          <h2 className="cd-display text-3xl sm:text-[32px] font-extrabold mt-2 tabular-nums text-gray-900 tracking-tight truncate">
            {card.value}
          </h2>
        </div>

        <div
          className={`w-13 h-13 p-3.5 shrink-0 rounded-2xl bg-gradient-to-br ${card.iconBg} flex items-center justify-center shadow-lg ${card.shadow} group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}
        >
          <Icon size={23} className="text-white" />
        </div>
      </div>

      {/* Subtle Animated Progress Bar */}
      <div className="relative mt-4 h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${card.iconBg} transition-all duration-1000`}
          style={{ width: card.barWidth }}
        />
      </div>

      <div className="relative flex items-center justify-between mt-3.5 pt-3 border-t border-gray-100/90">
        <p className="text-xs font-semibold text-gray-500 truncate">
          {card.note}
        </p>
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-orange-50/80 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
          <ArrowUpRight size={13} />
        </span>
      </div>
    </div>
  );
};

/* ============ CUSTOM GLASS TOOLTIP ============ */
const CustomTooltip = ({ active, payload, label, activeTab }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-[#1b120c]/95 text-white backdrop-blur-xl border border-orange-500/25 rounded-2xl shadow-2xl px-4 py-3.5 min-w-[185px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
        <span className="text-[10px] font-extrabold text-orange-400 uppercase tracking-widest">
          {activeTab === "daily" ? "Time Slot" : "Date"}
        </span>
        <span className="text-xs font-extrabold text-white">{label}</span>
      </div>

      <div className="space-y-2">
        {payload.map((entry) => (
          <div
            key={entry.dataKey}
            className="flex items-center justify-between gap-5 text-xs"
          >
            <span className="flex items-center gap-2 text-gray-300 font-semibold">
              <span
                className="w-2.5 h-2.5 rounded-full ring-2 ring-white/20"
                style={{ background: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-black text-white tabular-nums">
              {entry.name === "Sales"
                ? `₹${Number(entry.value).toLocaleString("en-IN")}`
                : `${entry.value} orders`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CanteenDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    dailyStats = [],
    monthlyStats = [],
    dailyLoading,
    monthlyLoading,
    error,
  } = useSelector((state) => state.CanteenDashBoardReducer);

  const [activeTab, setActiveTab] = useState("daily");
  const [chartType, setChartType] = useState("composed"); // "composed" | "area"

  // FETCH DASHBOARD DATA
  useEffect(() => {
    dispatch(getDailyDashboardStatsThunk());
    dispatch(getMonthlyDashboardStatsThunk());
  }, [dispatch]);

  // SELECT GRAPH DATA
  const chartData = activeTab === "daily" ? dailyStats : monthlyStats;
  const loading = activeTab === "daily" ? dailyLoading : monthlyLoading;

  // TOTAL ORDERS
  const totalOrders = chartData.reduce(
    (total, item) => total + (item.totalOrders || 0),
    0,
  );

  // TOTAL SALES
  const totalSales = chartData.reduce(
    (total, item) => total + (item.totalSales || 0),
    0,
  );

  // AVERAGE ORDER VALUE
  const averageOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

  // FORMAT LABEL
  const formattedData = useMemo(
    () =>
      chartData.map((item) => ({
        ...item,
        displayLabel:
          activeTab === "daily"
            ? item.label?.split(" ")[1] || item.label
            : item.label?.slice(5) || item.label,
      })),
    [chartData, activeTab],
  );

  // BEST PERIOD (highest sales)
  const bestPeriod = formattedData.reduce(
    (best, item) =>
      (item.totalSales || 0) > (best?.totalSales || 0) ? item : best,
    null,
  );

  // TOP 3 PERFORMING SLOTS
  const topSlots = useMemo(() => {
    return [...formattedData]
      .filter((item) => (item.totalSales || 0) > 0)
      .sort((a, b) => (b.totalSales || 0) - (a.totalSales || 0))
      .slice(0, 3);
  }, [formattedData]);

  const handleRefresh = () => {
    dispatch(getDailyDashboardStatsThunk());
    dispatch(getMonthlyDashboardStatsThunk());
  };

  const animatedSales = useCountUp(totalSales);
  const animatedOrders = useCountUp(totalOrders);
  const animatedAverage = useCountUp(Math.round(averageOrderValue));
  const animatedBest = useCountUp(bestPeriod?.totalSales || 0);

  const cards = [
    {
      label: "Total Sales",
      value: `₹${animatedSales.toLocaleString("en-IN")}`,
      note:
        activeTab === "daily"
          ? "Revenue in last 24 hours"
          : "Revenue in last 30 days",
      icon: IndianRupee,
      iconBg: "from-emerald-400 to-teal-600",
      blob: "bg-emerald-200",
      shadow: "shadow-emerald-200/80",
      spotlightColor: "rgba(16, 185, 129, 0.14)",
      barWidth: totalSales > 0 ? "85%" : "12%",
    },
    {
      label: "Completed Orders",
      value: animatedOrders.toLocaleString("en-IN"),
      note: "Successfully delivered orders",
      icon: ShoppingBag,
      iconBg: "from-orange-500 to-red-500",
      blob: "bg-orange-200",
      shadow: "shadow-orange-200/80",
      spotlightColor: "rgba(249, 115, 22, 0.16)",
      barWidth: totalOrders > 0 ? "76%" : "12%",
    },
    {
      label: "Avg. Order Value",
      value: `₹${animatedAverage.toLocaleString("en-IN")}`,
      note: "Average ticket size per order",
      icon: TrendingUp,
      iconBg: "from-sky-400 to-indigo-600",
      blob: "bg-sky-200",
      shadow: "shadow-sky-200/80",
      spotlightColor: "rgba(14, 165, 233, 0.14)",
      barWidth: averageOrderValue > 0 ? "68%" : "12%",
    },
    {
      label: activeTab === "daily" ? "Peak Hour" : "Best Day",
      value: bestPeriod ? bestPeriod.displayLabel : "—",
      note: bestPeriod
        ? `₹${animatedBest.toLocaleString("en-IN")} highest sales`
        : "No data available",
      icon: Trophy,
      iconBg: "from-violet-500 to-fuchsia-600",
      blob: "bg-purple-200",
      shadow: "shadow-purple-200/80",
      spotlightColor: "rgba(168, 85, 247, 0.14)",
      barWidth: bestPeriod ? "92%" : "12%",
    },
  ];

  const isRefreshing = dailyLoading || monthlyLoading;

  return (
    <div className="cd-body min-h-screen bg-[#fff8f1] text-gray-800 relative overflow-hidden p-4 md:p-8">
      <style>{styles}</style>

      {/* AMBIENT MESH & GRID BACKGROUND */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] cd-grid-pattern" />
      <div className="pointer-events-none absolute -top-36 -left-24 w-[500px] h-[500px] rounded-full bg-orange-300/25 blur-3xl cd-blob" />
      <div
        className="pointer-events-none absolute top-1/4 -right-32 w-[480px] h-[480px] rounded-full bg-amber-300/25 blur-3xl cd-blob"
        style={{ animationDelay: "5s" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[420px] h-[420px] rounded-full bg-rose-200/25 blur-3xl cd-blob"
        style={{ animationDelay: "10s" }}
      />

      <div className="relative max-w-[1600px] mx-auto">
        {/* ================= TOP NAVIGATION BAR (LEFT + HOME) ================= */}
        <div className="cd-hero-drop flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              title="Go Back"
              className="group inline-flex items-center gap-2 pl-2.5 pr-4 py-2 rounded-2xl bg-white/95 backdrop-blur border border-orange-100 text-gray-700 hover:text-orange-600 hover:border-orange-300 font-bold text-sm shadow-xs hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span className="grid place-items-center w-8 h-8 rounded-xl bg-orange-50 text-orange-600 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white group-hover:-translate-x-0.5 transition-all duration-300">
                <ArrowLeft size={16} />
              </span>
              Back
            </button>

            <button
              type="button"
              onClick={() => navigate(HOME_PATH)}
              title="Go Home"
              className="group inline-flex items-center gap-2 pl-2.5 pr-4 py-2 rounded-2xl bg-white/95 backdrop-blur border border-orange-100 text-gray-700 hover:text-orange-600 hover:border-orange-300 font-bold text-sm shadow-xs hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span className="grid place-items-center w-8 h-8 rounded-xl bg-orange-50 text-orange-600 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                <Home size={16} />
              </span>
              Home
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur border border-orange-100 text-xs font-bold text-gray-500 shadow-2xs">
            <span>Home</span>
            <ChevronRight size={13} className="text-orange-400" />
            <span className="text-orange-600 font-extrabold">Dashboard</span>
          </div>
        </div>

        {/* ================= EXECUTIVE HERO COMMAND BANNER ================= */}
        <header className="cd-hero-drop cd-auto-sweep relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#23160f] via-[#2c1910] to-[#1a100b] text-white p-6 md:p-8 mb-8 shadow-[0_22px_50px_rgba(26,16,11,0.28)] border border-orange-500/20">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute -right-16 -top-20 w-72 h-72 rounded-full bg-orange-500/25 blur-3xl" />
          <div className="pointer-events-none absolute left-1/3 -bottom-24 w-64 h-64 rounded-full bg-red-500/20 blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 md:gap-5">
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-2xl bg-orange-400/50 cd-ring" />
                <div className="relative w-15 h-15 p-3.5 flex items-center justify-center bg-gradient-to-br from-orange-400 via-orange-500 to-red-600 rounded-2xl shadow-xl shadow-orange-500/30 cd-float">
                  <LayoutDashboard size={28} className="text-white" />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold tracking-widest uppercase">
                    <span className="relative flex w-2 h-2">
                      <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 cd-ring" />
                      <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                    </span>
                    Live Analytics
                  </span>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-orange-200 text-[10px] font-bold">
                    <Flame size={11} className="text-orange-400" />
                    CampusBite Command
                  </span>
                </div>

                <h1 className="cd-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  Canteen{" "}
                  <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent cd-gradient">
                    Dashboard
                  </span>
                </h1>

                <p className="text-xs sm:text-sm text-orange-100/75 mt-1">
                  Real-time revenue intelligence, peak order hours, and
                  performance trends.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start md:self-center">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="cd-shine relative overflow-hidden flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-extrabold shadow-lg shadow-orange-600/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/40 active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <RefreshCw
                  size={16}
                  className={isRefreshing ? "animate-spin" : ""}
                />
                {isRefreshing ? "Syncing..." : "Refresh Stats"}
              </button>
            </div>
          </div>
        </header>

        {/* ================= BENTO SUMMARY CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {cards.map((card, i) => (
            <SpotlightStatCard key={card.label} card={card} index={i} />
          ))}
        </div>

        {/* ================= MAIN ANALYTICS STUDIO CARD ================= */}
        <div
          className="cd-fade-up relative overflow-hidden bg-white/95 backdrop-blur-xl border border-orange-100/90 rounded-[2rem] shadow-[0_14px_45px_rgba(249,115,22,0.07)] p-5 md:p-8"
          style={{ animationDelay: ".38s" }}
        >
          {/* TOP GRADIENT ACCENT */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 via-red-500 to-rose-500 cd-gradient" />

          {/* CHART HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 mt-1">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 border border-orange-200/70 flex items-center justify-center shadow-inner">
                <BarChart3 size={22} className="text-orange-600" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="cd-display text-xl md:text-2xl font-extrabold text-gray-900">
                    Sales & Orders Overview
                  </h2>
                  {bestPeriod && !loading && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-[11px] font-extrabold">
                      <Sparkles size={11} />
                      Peak: {bestPeriod.displayLabel}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-500 mt-0.5">
                  Comparing completed revenue (₹) against order volume
                </p>
              </div>
            </div>

            {/* CONTROLS: CHART TYPE + PERIOD TOGGLE */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Chart View Toggle (Composed vs Area) */}
              <div className="flex items-center bg-gray-100/90 p-1 rounded-2xl border border-gray-200/60">
                <button
                  type="button"
                  onClick={() => setChartType("composed")}
                  title="Bar + Line Chart"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    chartType === "composed"
                      ? "bg-white text-orange-600 shadow-xs"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <Activity size={14} />
                  Combo
                </button>
                <button
                  type="button"
                  onClick={() => setChartType("area")}
                  title="Smooth Area Chart"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    chartType === "area"
                      ? "bg-white text-orange-600 shadow-xs"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <AreaIcon size={14} />
                  Area
                </button>
              </div>

              {/* Sliding Pill Tab Toggle (Daily vs Monthly) */}
              <div className="relative flex items-center bg-gray-100/90 p-1 rounded-2xl border border-gray-200/60">
                <div
                  className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl bg-gradient-to-r from-orange-500 to-red-500 shadow-md shadow-orange-200 transition-all duration-300 ease-out ${
                    activeTab === "daily" ? "left-1" : "left-[calc(50%+2px)]"
                  }`}
                />

                {["daily", "monthly"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative z-10 flex items-center justify-center gap-1.5 w-26 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors duration-300 cursor-pointer ${
                      activeTab === tab
                        ? "text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <CalendarDays size={13} />
                    {tab === "daily" ? "Daily" : "Monthly"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CHART BODY */}
          {loading ? (
            <div className="h-[400px] flex flex-col gap-4 justify-end">
              <div className="flex items-end gap-3 h-full px-4">
                {[38, 68, 32, 84, 58, 94, 46, 74, 36, 62, 78, 52].map(
                  (h, i) => (
                    <div
                      key={i}
                      className="cd-skeleton flex-1 rounded-t-2xl"
                      style={{ height: `${h}%` }}
                    />
                  ),
                )}
              </div>
              <p className="text-xs font-bold text-gray-400 text-center tracking-wider uppercase">
                Fetching performance analytics...
              </p>
            </div>
          ) : error ? (
            <div className="h-[400px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-4">
                <AlertCircle size={30} className="text-red-500" />
              </div>
              <p className="text-sm font-bold text-red-600 max-w-md">
                {typeof error === "string"
                  ? error
                  : "Failed to load dashboard data"}
              </p>
              <button
                onClick={handleRefresh}
                className="mt-5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-extrabold shadow-lg shadow-orange-200 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
              >
                Retry Connection
              </button>
            </div>
          ) : chartData.length > 0 ? (
            <div
              key={`${activeTab}-${chartType}`}
              className="w-full h-[400px] cd-chart-in"
            >
              <ResponsiveContainer width="100%" height="100%">
                {chartType === "composed" ? (
                  <ComposedChart
                    data={formattedData}
                    margin={{ top: 16, right: 15, left: 5, bottom: 5 }}
                  >
                    <defs>
                      <linearGradient
                        id="salesGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#f97316" stopOpacity={1} />
                        <stop
                          offset="100%"
                          stopColor="#ef4444"
                          stopOpacity={0.82}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#f1f5f9"
                    />

                    <XAxis
                      dataKey="displayLabel"
                      tick={{ fontSize: 11, fill: "#64748b", fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                      minTickGap={15}
                      dy={6}
                    />

                    <YAxis
                      yAxisId="sales"
                      tick={{ fontSize: 11, fill: "#64748b", fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(value) => `₹${value}`}
                    />

                    <YAxis
                      yAxisId="orders"
                      orientation="right"
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: "#3b82f6", fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      cursor={{ fill: "rgba(249, 115, 22, 0.06)", radius: 10 }}
                      content={<CustomTooltip activeTab={activeTab} />}
                    />

                    <Legend
                      iconType="circle"
                      wrapperStyle={{
                        fontSize: "12px",
                        fontWeight: 700,
                        paddingTop: "20px",
                      }}
                    />

                    {bestPeriod && (
                      <ReferenceLine
                        yAxisId="sales"
                        x={bestPeriod.displayLabel}
                        stroke="#fb923c"
                        strokeDasharray="3 3"
                        strokeOpacity={0.75}
                      />
                    )}

                    <Bar
                      yAxisId="sales"
                      dataKey="totalSales"
                      name="Sales"
                      fill="url(#salesGradient)"
                      radius={[10, 10, 0, 0]}
                      maxBarSize={42}
                      animationDuration={1000}
                      animationEasing="ease-out"
                    />

                    <Line
                      yAxisId="orders"
                      type="monotone"
                      dataKey="totalOrders"
                      name="Orders"
                      stroke="#2563eb"
                      strokeWidth={3}
                      dot={{
                        r: 4,
                        fill: "#ffffff",
                        stroke: "#2563eb",
                        strokeWidth: 2.5,
                      }}
                      activeDot={{
                        r: 7,
                        fill: "#2563eb",
                        stroke: "#ffffff",
                        strokeWidth: 3,
                      }}
                      animationDuration={1400}
                      animationEasing="ease-out"
                    />
                  </ComposedChart>
                ) : (
                  <AreaChart
                    data={formattedData}
                    margin={{ top: 16, right: 15, left: 5, bottom: 5 }}
                  >
                    <defs>
                      <linearGradient
                        id="salesAreaFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#f97316"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#f97316"
                          stopOpacity={0.0}
                        />
                      </linearGradient>
                      <linearGradient
                        id="ordersAreaFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#2563eb"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="95%"
                          stopColor="#2563eb"
                          stopOpacity={0.0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#f1f5f9"
                    />

                    <XAxis
                      dataKey="displayLabel"
                      tick={{ fontSize: 11, fill: "#64748b", fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                      minTickGap={15}
                      dy={6}
                    />

                    <YAxis
                      yAxisId="sales"
                      tick={{ fontSize: 11, fill: "#64748b", fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(value) => `₹${value}`}
                    />

                    <YAxis
                      yAxisId="orders"
                      orientation="right"
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: "#3b82f6", fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      content={<CustomTooltip activeTab={activeTab} />}
                    />

                    <Legend
                      iconType="circle"
                      wrapperStyle={{
                        fontSize: "12px",
                        fontWeight: 700,
                        paddingTop: "20px",
                      }}
                    />

                    <Area
                      yAxisId="sales"
                      type="monotone"
                      dataKey="totalSales"
                      name="Sales"
                      stroke="#f97316"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#salesAreaFill)"
                      animationDuration={1100}
                    />

                    <Area
                      yAxisId="orders"
                      type="monotone"
                      dataKey="totalOrders"
                      name="Orders"
                      stroke="#2563eb"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#ordersAreaFill)"
                      animationDuration={1400}
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[400px] flex flex-col items-center justify-center text-center">
              <div className="relative mb-5">
                <div className="absolute inset-0 w-24 h-24 -m-2 bg-orange-200/50 blur-2xl rounded-full" />
                <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-100 to-amber-50 border border-orange-200 flex items-center justify-center cd-float">
                  <ShoppingBag size={34} className="text-orange-500" />
                </div>
              </div>

              <h3 className="cd-display text-lg font-extrabold text-gray-800">
                No Completed Orders Yet
              </h3>

              <p className="text-xs text-gray-500 mt-1.5 max-w-xs">
                Once orders are completed in this period, your sales and order
                trends will appear here.
              </p>
            </div>
          )}

          {/* TOP PERFORMING SLOTS STRIP */}
          {topSlots.length > 0 && !loading && (
            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-gray-700">
                <Trophy size={15} className="text-amber-500" />
                <span>
                  Top {activeTab === "daily" ? "Hours" : "Days"} by Revenue:
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {topSlots.map((slot, idx) => (
                  <span
                    key={slot.displayLabel}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#fff8f1] border border-orange-200/70 text-xs font-bold text-gray-800"
                  >
                    <span className="w-4 h-4 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-black flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span>{slot.displayLabel}</span>
                    <span className="text-orange-600 font-extrabold">
                      ₹{Number(slot.totalSales).toLocaleString("en-IN")}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CHART FOOTER */}
          <div className="border-t border-gray-100 mt-5 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-orange-400 cd-ring" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-orange-500" />
              </span>

              <p className="text-xs font-medium text-gray-500">
                {activeTab === "daily"
                  ? "Showing hourly completed orders from the last 24 hours."
                  : "Showing day-wise completed orders from the last 30 days."}
              </p>
            </div>

            <span className="text-[11px] font-bold text-gray-400">
              Currency: INR (₹)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
