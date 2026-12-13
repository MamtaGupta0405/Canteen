import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  ShoppingBag,
  ArrowLeft,
  Home,
  ChevronRight,
  Sparkles,
  UtensilsCrossed,
  Layers,
  LayoutGrid,
} from "lucide-react";

import { openCreatePopUp } from "../../Store/Product/ProductSlice";
import { Product } from "./Product";
import { CreateProduct } from "./CreateProduct";
import { DeleteProduct } from "./DeleteProduct";
import { UpdateProduct } from "./UpdateProduct";

const HOME_PATH = "/";

/* ============ HEAVY & SMOOTH ANIMATIONS ============ */
const styles = `
  @keyframes pmHeroDrop {
    0%   { opacity: 0; transform: translateY(-45px) scale(.94); }
    70%  { opacity: 1; transform: translateY(4px) scale(1.008); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes pmSectionRise {
    0%   { opacity: 0; transform: translateY(38px) scale(.97); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes pmSlideLeft {
    0%   { opacity: 0; transform: translateX(-32px); }
    100% { opacity: 1; transform: translateX(0); }
  }
  @keyframes pmFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-11px) rotate(5deg); }
  }
  @keyframes pmBlob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(55px, -35px) scale(1.16); }
    66%      { transform: translate(-35px, 45px) scale(.9); }
  }
  @keyframes pmOrbit {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50%      { transform: translate(28px, -22px) scale(1.18); }
  }
  @keyframes pmGradient {
    0%, 100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
  }
  @keyframes pmRing {
    0%   { transform: scale(0.95); opacity: .75; }
    100% { transform: scale(2.45); opacity: 0; }
  }
  @keyframes pmSweep {
    0%   { transform: translateX(-140%) skewX(-22deg); }
    100% { transform: translateX(340%) skewX(-22deg); }
  }
  @keyframes pmSparkleSpin {
    0%, 100% { transform: rotate(0deg) scale(1); }
    50%      { transform: rotate(20deg) scale(1.25); }
  }

  .pm-hero-drop    { animation: pmHeroDrop .8s cubic-bezier(.22, 1, .36, 1) both; }
  .pm-section-rise { animation: pmSectionRise .75s cubic-bezier(.22, 1, .36, 1) both; }
  .pm-slide-left   { animation: pmSlideLeft .65s cubic-bezier(.22, 1, .36, 1) both; }
  .pm-float        { animation: pmFloat 3.6s ease-in-out infinite; }
  .pm-blob         { animation: pmBlob 14s ease-in-out infinite; }
  .pm-orbit        { animation: pmOrbit 7s ease-in-out infinite; }
  .pm-ring         { animation: pmRing 2s ease-out infinite; }
  .pm-sparkle      { animation: pmSparkleSpin 2.5s ease-in-out infinite; }
  .pm-gradient     { background-size: 200% 200%; animation: pmGradient 6s ease infinite; }

  .pm-shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.65), transparent);
    transform: translateX(-140%) skewX(-22deg);
  }
  .pm-shine:hover::after { animation: pmSweep .85s ease; }

  .pm-shine-auto::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 28%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
    transform: translateX(-140%) skewX(-22deg);
    animation: pmSweep 4.2s ease-in-out infinite;
  }

  .pm-dots {
    background-image: radial-gradient(rgba(249,115,22,.22) 1.2px, transparent 1.2px);
    background-size: 24px 24px;
    mask-image: radial-gradient(ellipse at top, black 25%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse at top, black 25%, transparent 75%);
  }
`;

export const ProductManagementNav = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const headerRef = useRef(null);

  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const { isCreatePopUp, isEditPopUp, isDeletePopUp } = useSelector(
    (state) => state.ProductReducer,
  );

  const handleHeaderMouseMove = (e) => {
    if (!headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 text-gray-800 relative overflow-hidden">
      <style>{styles}</style>

      {/* ================= ANIMATED BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] pm-dots" />
      <div className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-orange-300/30 blur-3xl pm-blob" />
      <div
        className="pointer-events-none absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-amber-300/30 blur-3xl pm-blob"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-rose-200/30 blur-3xl pm-blob"
        style={{ animationDelay: "8s" }}
      />

      <div className="relative max-w-[1600px] mx-auto px-4 md:px-8 py-6 md:py-8">
        {/* ================= HERO ANIMATED BANNER ================= */}
        <header
          ref={headerRef}
          onMouseMove={handleHeaderMouseMove}
          onMouseLeave={() =>
            setSpotlight((prev) => ({ ...prev, active: false }))
          }
          className="pm-hero-drop relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 pm-gradient shadow-2xl shadow-orange-300/60 p-6 md:p-9 mb-8"
        >
          {/* Cursor Spotlight */}
          <div
            className="pointer-events-none absolute -inset-px transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(400px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255,255,255,0.25), transparent 70%)`,
            }}
          />

          {/* Floating Decorative Circles & Watermark */}
          <div className="pointer-events-none absolute -right-14 -top-20 w-76 h-76 rounded-full bg-white/15 pm-orbit" />
          <div
            className="pointer-events-none absolute right-44 -bottom-28 w-64 h-64 rounded-full bg-white/10 pm-orbit"
            style={{ animationDelay: "2.5s" }}
          />
          <UtensilsCrossed
            size={200}
            className="pointer-events-none absolute -right-4 -bottom-8 text-white/10 -rotate-12 pm-float"
          />

          {/* Auto Shine Sweep */}
          <div className="pm-shine-auto pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]" />

          <div className="relative">
            {/* TOP ROW: BACK + HOME + BREADCRUMB */}
            <div
              className="pm-slide-left flex flex-wrap items-center justify-between gap-3 mb-6"
              style={{ animationDelay: ".2s" }}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate(-1)}
                  title="Go Back"
                  className="group flex items-center gap-2 pl-3.5 pr-4 py-2.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold hover:bg-white hover:text-orange-600 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <ArrowLeft
                    size={18}
                    className="group-hover:-translate-x-1.5 transition-transform duration-300"
                  />
                  Back
                </button>

                <button
                  onClick={() => navigate(HOME_PATH)}
                  title="Go Home"
                  className="group flex items-center gap-2 pl-3.5 pr-4 py-2.5 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold hover:bg-white hover:text-orange-600 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <Home
                    size={17}
                    className="group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300"
                  />
                  Dashboard
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/15 backdrop-blur-md text-xs font-bold text-orange-100">
                <Layers size={13} />
                <span>Home</span>
                <ChevronRight size={13} />
                <span className="text-white">Products</span>
              </div>
            </div>

            {/* MAIN HEADER CONTENT */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4 md:gap-5">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-3xl bg-white pm-ring" />
                  <div
                    className="absolute inset-0 rounded-3xl bg-white/60 pm-ring"
                    style={{ animationDelay: "1s" }}
                  />
                  <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-3xl bg-white shadow-2xl shadow-orange-900/30 pm-float">
                    <ShoppingBag size={34} className="text-orange-500" />
                  </div>
                </div>

                <div className="text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[11px] font-extrabold mb-2">
                    <Sparkles size={13} className="pm-sparkle text-amber-200" />
                    CANTEEN MENU
                  </div>

                  <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">
                    Product Management
                  </h1>

                  <p className="text-sm text-orange-100 mt-1">
                    Add, edit and organise everything on your menu.
                  </p>
                </div>
              </div>

              {/* ANIMATED CREATE BUTTON */}
              <button
                onClick={() => dispatch(openCreatePopUp())}
                className="pm-shine group relative overflow-hidden shrink-0 flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-white text-orange-600 text-sm font-black shadow-2xl shadow-orange-900/30 hover:-translate-y-1.5 hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md shadow-orange-300 group-hover:rotate-180 transition-transform duration-500">
                  <Plus size={18} strokeWidth={3} className="text-white" />
                </span>
                Create Product
              </button>
            </div>
          </div>
        </header>

        {/* ================= PRODUCT SECTION ================= */}
        <section
          className="pm-section-rise relative overflow-hidden bg-white/90 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-orange-100/60 p-5 md:p-8"
          style={{ animationDelay: ".25s" }}
        >
          {/* TOP GRADIENT ACCENT */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 via-red-500 to-rose-500 pm-gradient" />

          <div className="flex items-center gap-3.5 mb-6 mt-1">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center shadow-inner">
              <LayoutGrid size={22} className="text-orange-600" />
            </div>

            <div>
              <h2 className="text-lg md:text-xl font-black text-gray-800">
                All Products
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Edit or remove items from your menu
              </p>
            </div>
          </div>

          <Product showHeader={false} />
        </section>
      </div>

      {/* ================= POPUPS ================= */}
      {isCreatePopUp && <CreateProduct />}
      {isEditPopUp && <UpdateProduct />}
      {isDeletePopUp && <DeleteProduct />}
    </div>
  );
};
