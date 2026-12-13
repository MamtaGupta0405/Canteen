import React, { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Pencil, Trash2, Clock, ImageOff, Zap } from "lucide-react";

import {
  openEditPopUp,
  openDeletePopUp,
} from "../../Store/Product/ProductSlice";

/* ============ HIGH-ENERGY CARD ANIMATIONS ============ */
const styles = `
  @keyframes pcGradient {
    0%, 100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
  }
  @keyframes pcSheen {
    0%   { transform: translateX(-130%) skewX(-20deg); }
    100% { transform: translateX(330%) skewX(-20deg); }
  }
  @keyframes pcPriceBounce {
    0%, 100% { transform: translateY(0) scale(1); }
    50%      { transform: translateY(-5px) scale(1.04); }
  }
  @keyframes pcBolt {
    0%, 100% { transform: scale(1) rotate(0deg); }
    50%      { transform: scale(1.3) rotate(-14deg); }
  }
  @keyframes pcWiggle {
    0%, 100% { transform: rotate(0deg) scale(1); }
    25%      { transform: rotate(-16deg) scale(1.3); }
    75%      { transform: rotate(16deg) scale(1.3); }
  }

  .pc-gradient { background-size: 200% 200%; animation: pcGradient 6s ease infinite; }
  .pc-price    { animation: pcPriceBounce 2.8s ease-in-out infinite; }
  .pc-bolt     { animation: pcBolt 1.6s ease-in-out infinite; }
  .group:hover .pc-emoji { animation: pcWiggle .55s ease; }

  .pc-sheen::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
    transform: translateX(-130%) skewX(-20deg);
    pointer-events: none;
  }
  .group:hover .pc-sheen::after { animation: pcSheen .95s ease; }

  .pc-btn::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
    transform: translateX(-130%) skewX(-20deg);
  }
  .pc-btn:hover::after { animation: pcSheen .75s ease; }

  /* Mouse follow radial glow */
  .pc-glow::before {
    content: "";
    position: absolute; inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(249, 115, 22, 0.14), transparent 48%);
    opacity: 0;
    transition: opacity .35s;
    z-index: 15;
  }
  .pc-glow:hover::before { opacity: 1; }
`;

/* Category styles */
const CATEGORY = {
  Breakfast: { emoji: "🥞", chip: "bg-amber-100 text-amber-800" },
  Meals: { emoji: "🍛", chip: "bg-emerald-100 text-emerald-800" },
  Snacks: { emoji: "🍟", chip: "bg-orange-100 text-orange-800" },
  Beverages: { emoji: "🥤", chip: "bg-sky-100 text-sky-800" },
  Desserts: { emoji: "🍰", chip: "bg-pink-100 text-pink-800" },
  "Fast Food": { emoji: "🍔", chip: "bg-red-100 text-red-800" },
};

export const ProductCard = ({ product, view = "grid" }) => {
  const dispatch = useDispatch();
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const {
    _id,
    productName,
    description,
    price,
    image,
    category,
    preparationTime,
  } = product;

  const cat = CATEGORY[category] || {
    emoji: "🍴",
    chip: "bg-orange-100 text-orange-800",
  };

  const isQuick = Number(preparationTime) <= 10;
  const isList = view === "list";

  // 3D Tilt + Mouse Spotlight Glow
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--mx", `${x}px`);
    cardRef.current.style.setProperty("--my", `${y}px`);

    if (!isList) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5; // Max 5 deg tilt
      const rotateY = ((x - centerX) / centerX) * 5;
      setTilt({ rx: rotateX, ry: rotateY });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          tilt.rx !== 0 || tilt.ry !== 0
            ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-8px)`
            : undefined,
      }}
      className={`pc-glow group relative h-full bg-white border border-gray-100 shadow-md shadow-orange-100/50 hover:shadow-2xl hover:shadow-orange-300/60 hover:border-orange-200 transition-all duration-300 ease-out overflow-hidden rounded-3xl ${
        isList
          ? "flex flex-col sm:flex-row hover:-translate-y-1.5"
          : "flex flex-col"
      }`}
    >
      <style>{styles}</style>

      {/* TOP ACCENT LINE */}
      <div className="absolute top-0 left-0 right-0 h-1.5 z-20 bg-gradient-to-r from-orange-400 via-red-500 to-rose-500 pc-gradient" />

      {/* ================= IMAGE ================= */}
      <div
        className={`pc-sheen relative overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50 shrink-0 ${
          isList ? "w-full sm:w-56 h-44 sm:h-auto" : "h-52"
        }`}
      >
        {imgError || !image ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-orange-300">
            <ImageOff size={34} />
            <p className="text-[11px] font-semibold mt-2">No Image</p>
          </div>
        ) : (
          <img
            src={image}
            alt={productName}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-112 group-hover:rotate-1 transition-transform duration-700"
          />
        )}

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />

        {/* Category Chip */}
        <span
          className={`absolute top-4 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black shadow-md ${cat.chip}`}
        >
          <span className="pc-emoji text-sm leading-none inline-block">
            {cat.emoji}
          </span>
          {category}
        </span>

        {/* Quick Badge */}
        {isQuick && (
          <span className="absolute top-4 right-3 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white text-[10px] font-black text-orange-600 shadow-md">
            <Zap
              size={12}
              className="pc-bolt fill-orange-500 text-orange-500"
            />
            Quick
          </span>
        )}

        {/* Bouncing Price Tag */}
        <span className="pc-price absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-white text-base font-black text-gray-800 shadow-lg ring-2 ring-orange-200">
          <span className="text-orange-500">₹</span>
          {price}
        </span>
      </div>

      {/* ================= DETAILS ================= */}
      <div
        className={`relative z-10 flex flex-1 p-5 ${
          isList
            ? "flex-col sm:flex-row sm:items-center justify-between gap-4"
            : "flex-col"
        }`}
      >
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-black text-gray-800 tracking-tight line-clamp-1 group-hover:text-orange-600 group-hover:translate-x-1 transition-all duration-300">
            {productName}
          </h2>

          <p
            className={`text-sm text-gray-500 mt-1.5 line-clamp-2 ${
              isList ? "" : "min-h-[40px]"
            }`}
          >
            {description}
          </p>

          <p className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-gray-500">
            <Clock
              size={14}
              className="text-orange-500 group-hover:rotate-[360deg] transition-transform duration-700"
            />
            {preparationTime} min prep time
          </p>
        </div>

        {/* ================= BUTTONS ================= */}
        <div
          className={`flex gap-2.5 ${
            isList
              ? "sm:w-60 shrink-0"
              : "mt-5 pt-4 border-t border-dashed border-gray-200"
          }`}
        >
          <button
            onClick={() => dispatch(openEditPopUp(_id))}
            className="pc-btn group/btn relative overflow-hidden flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-orange-50 text-orange-600 text-xs font-bold hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <Pencil
              size={15}
              className="group-hover/btn:-rotate-12 transition-transform"
            />
            Edit
          </button>

          <button
            onClick={() => dispatch(openDeletePopUp(_id))}
            className="pc-btn group/btn relative overflow-hidden flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 text-red-500 text-xs font-bold hover:bg-gradient-to-r hover:from-red-500 hover:to-rose-600 hover:text-white hover:shadow-lg hover:shadow-red-200 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <Trash2
              size={15}
              className="group-hover/btn:scale-110 transition-transform"
            />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
