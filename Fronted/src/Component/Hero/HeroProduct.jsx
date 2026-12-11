import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { Breakfast } from "./Breakfast";
import { Beverages } from "./Beverages";
import { Desserts } from "./Desserts";
import { FastFood } from "./FastFood";
import { Meals } from "./Meals";
import { Snacks } from "./Snacks";
import { TodaySpecial } from "./TodaySpecial";

import { getCartThunk } from "../../Store/AddToCard/CartApi";

import {
  Utensils,
  Coffee,
  Heart,
  Clock,
  ArrowRight,
  Sparkles,
  Flame,
  Sandwich,
  Cake,
  CupSoda,
  Salad,
  Pizza,
  Timer,
  BadgeCheck,
} from "lucide-react";

const foodCategories = [
  { name: "Today's Special", id: "today-special", icon: Sparkles },
  { name: "Breakfast", id: "breakfast", icon: Coffee },
  { name: "Meals", id: "meals", icon: Salad },
  { name: "Snacks", id: "snacks", icon: Sandwich },
  { name: "Beverages", id: "beverages", icon: CupSoda },
  { name: "Desserts", id: "desserts", icon: Cake },
  { name: "Fast Food", id: "fast-food", icon: Pizza },
];

const perks = [
  { icon: Utensils, title: "Fresh food", text: "Cooked when you order" },
  { icon: Clock, title: "Quick service", text: "Skip the long queue" },
  { icon: Coffee, title: "Hot & cold drinks", text: "Chai, coffee, shakes" },
  { icon: BadgeCheck, title: "Campus prices", text: "Easy on the pocket" },
];

// Sample ticket items (apne real items/prices se replace kar sakte ho)
const ticketItems = [
  { emoji: "🍔", name: "Veg Burger", price: 60 },
  { emoji: "🍟", name: "Peri Peri Fries", price: 50 },
  { emoji: "🥤", name: "Cold Coffee", price: 45 },
];

export const HeroProduct = () => {
  const dispatch = useDispatch();
  const [activeId, setActiveId] = useState("today-special");

  useEffect(() => {
    dispatch(getCartThunk());
  }, [dispatch]);

  // Scroll karte waqt active category highlight karo
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );

    foodCategories.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const total = ticketItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cb-body w-full min-w-0 overflow-x-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .cb-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .cb-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .cb-hero {
          background:
            radial-gradient(circle at 88% 12%, rgba(255, 196, 102, 0.28), transparent 32%),
            radial-gradient(circle at 5% 100%, rgba(120, 30, 5, 0.45), transparent 40%),
            linear-gradient(125deg, #7c2208 0%, #b83a0e 45%, #e8660f 100%);
        }

        /* Ticket ke side notches */
        .cb-ticket { position: relative; }
        .cb-ticket::before,
        .cb-ticket::after {
          content: "";
          position: absolute;
          top: 58%;
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          background: #b83a0e;
        }
        .cb-ticket::before { left: -11px; }
        .cb-ticket::after { right: -11px; }

        .cb-bob { animation: cbBob 5s ease-in-out infinite; }
        @keyframes cbBob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-8px) rotate(-2deg); }
        }

        .cb-scroll { scrollbar-width: none; }
        .cb-scroll::-webkit-scrollbar { display: none; }

        .cb-focus:focus-visible {
          outline: 3px solid #ffb86b;
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .cb-bob { animation: none; transform: rotate(-2deg); }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="px-3 sm:px-6 pt-4 md:pt-6">
        <div className="cb-hero relative max-w-7xl mx-auto rounded-[28px] md:rounded-[40px] overflow-hidden pb-20 md:pb-24">
          <div className="absolute -right-28 -top-28 w-96 h-96 rounded-full border border-white/10" />
          <div className="absolute -left-20 -bottom-32 w-80 h-80 rounded-full border border-white/10" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-12 px-6 sm:px-10 md:px-14 pt-12 md:pt-16">
            {/* LEFT */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/25 rounded-full pl-3 pr-4 py-1.5 text-white text-sm font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-70 animate-ping motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-300" />
                </span>
                Canteen is open · Order now
              </div>

              <h1 className="cb-display mt-6 text-[2.75rem] sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.02] tracking-tight">
                Good food,
                <span className="block text-orange-200">better days.</span>
              </h1>

              <p className="mt-6 max-w-md text-orange-50/90 text-base md:text-lg leading-relaxed">
                Campus ke favourite meals, snacks aur drinks, ek jagah. Order
                karo, token lo, aur seedha apna khana uthao.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <button
                  onClick={() => scrollToSection("today-special")}
                  className="cb-focus group inline-flex items-center gap-3 bg-white text-[#a83208] px-7 py-3.5 rounded-full font-bold shadow-xl shadow-black/20 hover:bg-orange-50 active:scale-[0.98] transition"
                >
                  Explore menu
                  <ArrowRight
                    size={19}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button
                  onClick={() => scrollToSection("fast-food")}
                  className="cb-focus inline-flex items-center gap-2 border border-white/50 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-white/10 active:scale-[0.98] transition"
                >
                  <Flame size={18} />
                  Popular food
                </button>
              </div>
            </div>

            {/* RIGHT: ORDER TICKET */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="cb-bob cb-ticket w-full max-w-[340px] bg-[#fffaf3] rounded-[26px] shadow-2xl shadow-black/30 text-[#2b1608]">
                <div className="px-6 pt-6 pb-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#8a6a52]">
                        Your order token
                      </p>
                      <p className="cb-display text-4xl font-extrabold leading-none mt-1">
                        #42
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                      <Timer size={14} />
                      Ready in 8 min
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {ticketItems.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100 text-xl shrink-0">
                            {item.emoji}
                          </span>
                          <span className="font-semibold text-sm truncate">
                            {item.name}
                          </span>
                        </span>
                        <span className="text-sm font-bold">₹{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t-2 border-dashed border-orange-200 mx-4" />

                <div className="px-6 py-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#8a6a52]">
                      Total
                    </p>
                    <p className="cb-display text-2xl font-extrabold">
                      ₹{total}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 bg-[#2b1608] text-white text-sm font-bold px-4 py-2.5 rounded-full">
                    <Heart size={16} className="text-orange-300" />
                    Made fresh
                  </span>
                </div>
              </div>

              {/* Floating emoji (sirf bade screens par) */}
              <div className="hidden sm:grid place-items-center absolute -top-3 -left-2 lg:left-0 w-16 h-16 bg-white rounded-2xl shadow-xl text-3xl rotate-[-8deg]">
                🍕
              </div>
              <div className="hidden sm:grid place-items-center absolute -bottom-4 right-2 w-16 h-16 bg-white rounded-2xl shadow-xl text-3xl rotate-[7deg]">
                🍰
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PERKS STRIP (hero ke upar overlap) ================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 -mt-12 md:-mt-14">
        <div className="bg-white rounded-3xl shadow-xl shadow-orange-900/10 border border-orange-100 grid grid-cols-2 md:grid-cols-4 md:divide-x divide-orange-100">
          {perks.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-center gap-3 p-4 md:p-5 min-w-0"
            >
              <span className="grid place-items-center w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 shrink-0">
                <Icon size={22} />
              </span>
              <div className="min-w-0">
                <h3 className="font-bold text-sm md:text-[15px] truncate">
                  {title}
                </h3>
                <p className="text-xs text-[#8a6a52] truncate">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= STICKY CATEGORY NAV ================= */}
      {/* Agar tumhara navbar sticky hai to top-0 ko navbar ki height se badal do, e.g. top-16 */}
      <nav
        aria-label="Food categories"
        className="sticky top-0 z-30 mt-8 bg-[#fffaf5]/90 backdrop-blur-md border-b border-orange-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="cb-scroll flex gap-2 overflow-x-auto">
            {foodCategories.map(({ id, name, icon: Icon }) => {
              const isActive = activeId === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`cb-focus shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold border transition-colors ${
                    isActive
                      ? "bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-600/25"
                      : "bg-white text-[#4a2a14] border-orange-100 hover:border-orange-400 hover:text-orange-700"
                  }`}
                >
                  <Icon size={17} />
                  <span className="whitespace-nowrap">{name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ================= FOOD SECTIONS ================= */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-14 min-w-0">
        <section id="today-special" className="w-full min-w-0 scroll-mt-24">
          <TodaySpecial />
        </section>

        <section id="breakfast" className="w-full min-w-0 scroll-mt-24">
          <Breakfast />
        </section>

        <section id="meals" className="w-full min-w-0 scroll-mt-24">
          <Meals />
        </section>

        <section id="snacks" className="w-full min-w-0 scroll-mt-24">
          <Snacks />
        </section>

        <section id="beverages" className="w-full min-w-0 scroll-mt-24">
          <Beverages />
        </section>

        <section id="desserts" className="w-full min-w-0 scroll-mt-24">
          <Desserts />
        </section>

        <section id="fast-food" className="w-full min-w-0 scroll-mt-24">
          <FastFood />
        </section>
      </main>

      {/* ================= BOTTOM BANNER ================= */}
      {/* ================= BOTTOM BANNER ================= */}
      <section className="px-4 sm:px-6 pb-12">
        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#2b1608] text-white px-6 sm:px-10 md:px-14 py-10 md:py-14">
          {/* soft glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-orange-500/25 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-center">
            {/* LEFT: copy + CTA */}
            <div className="max-w-xl">
              <h2 className="cb-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.08] tracking-tight">
                Hungry? Skip the queue.
              </h2>

              <p className="mt-4 text-orange-100/80 text-base md:text-lg leading-relaxed">
                Pick your food from today's menu, place your order, and collect
                it as soon as your token is called.
              </p>

              <button
                onClick={() => scrollToSection("today-special")}
                className="cb-focus group mt-7 inline-flex items-center gap-2 bg-orange-500 text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-orange-900/40 hover:bg-orange-400 active:scale-[0.98] transition"
              >
                Order today's special
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

            {/* RIGHT: how it works */}
            <ol className="space-y-3">
              {[
                {
                  icon: Utensils,
                  title: "Choose your food",
                  text: "Browse the menu and add items to your cart.",
                },
                {
                  icon: BadgeCheck,
                  title: "Get your token",
                  text: "Place the order and receive your token number.",
                },
                {
                  icon: Timer,
                  title: "Pick up when ready",
                  text: "Show your token at the counter and enjoy.",
                },
              ].map(({ icon: Icon, title, text }, index) => (
                <li
                  key={title}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-4"
                >
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-orange-500/20 text-orange-300 shrink-0">
                    <Icon size={22} />
                  </span>

                  <div className="min-w-0">
                    <p className="font-bold text-[15px]">
                      <span className="text-orange-300 mr-1.5">
                        {index + 1}.
                      </span>
                      {title}
                    </p>
                    <p className="text-sm text-orange-100/70 mt-0.5">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};
