import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";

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
  Clock,
  ArrowRight,
  Flame,
  CupSoda,
  Wallet,
  Timer,
  ShoppingBag,
} from "lucide-react";

const foodCategories = [
  {
    id: "today-special",
    name: "Today's Special",
    emoji: "⭐",
    tint: "from-[#ffe1cc] to-[#ffc9c9]",
    Section: TodaySpecial,
  },
  {
    id: "breakfast",
    name: "Breakfast",
    emoji: "🥞",
    tint: "from-[#fff1c2] to-[#ffd9a8]",
    Section: Breakfast,
  },
  {
    id: "meals",
    name: "Meals",
    emoji: "🍛",
    tint: "from-[#dcf5dd] to-[#bfe9d6]",
    Section: Meals,
  },
  {
    id: "snacks",
    name: "Snacks",
    emoji: "🥪",
    tint: "from-[#fff6bf] to-[#ffe08a]",
    Section: Snacks,
  },
  {
    id: "beverages",
    name: "Beverages",
    emoji: "🥤",
    tint: "from-[#dbeeff] to-[#cdd8ff]",
    Section: Beverages,
  },
  {
    id: "desserts",
    name: "Desserts",
    emoji: "🍰",
    tint: "from-[#ffe0ef] to-[#f3d1ff]",
    Section: Desserts,
  },
  {
    id: "fast-food",
    name: "Fast Food",
    emoji: "🍔",
    tint: "from-[#ffdcd2] to-[#ffc59e]",
    Section: FastFood,
  },
];

const perks = [
  { icon: Utensils, title: "Fresh food", text: "Cooked when you order" },
  { icon: Clock, title: "Quick service", text: "Skip the long queue" },
  { icon: CupSoda, title: "Hot & cold drinks", text: "Tea, coffee, shakes" },
  { icon: Wallet, title: "Campus prices", text: "Easy on the pocket" },
];

// Sample numbers: replace them with your real numbers
const stats = [
  { value: 50, suffix: "+", label: "Menu items" },
  { value: 8, suffix: " min", label: "Avg. wait" },
  { value: 1000, suffix: "+", label: "Students" },
];

const steps = [
  {
    icon: Utensils,
    title: "Choose your food",
    text: "Browse the menu and add items to your cart.",
  },
  {
    icon: ShoppingBag,
    title: "Place your order",
    text: "Check your cart and confirm the order.",
  },
  {
    icon: Timer,
    title: "Pick up and enjoy",
    text: "Collect your food from the counter.",
  },
];

const rotatingWords = ["meals", "snacks", "tea", "shakes", "desserts"];

const scrollToSection = (id) => {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--d": `${delay}ms` }}
      className={`cb-reveal h-full ${inView ? "is-in" : ""}`}
    >
      {children}
    </div>
  );
};

const Counter = ({ to, suffix }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(Math.max((now - start) / 1400, 0), 1);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
};

const RotatingWord = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setI((n) => (n + 1) % rotatingWords.length),
      2400,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <span
      key={i}
      className="cb-word text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500"
    >
      {rotatingWords[i]}.
    </span>
  );
};

/* Column that scrolls straight up or down */
const FoodColumn = ({ items, reverse = false }) => (
  <div className="cb-col overflow-hidden h-full">
    <div className={reverse ? "cb-loop-down" : "cb-loop-up"}>
      {[0, 1].map((copy) => (
        <div key={copy} aria-hidden={copy === 1}>
          {items.map(({ id, name, emoji, tint }) => (
            <div key={id} className="pb-4">
              <button
                onClick={() => scrollToSection(id)}
                tabIndex={copy === 1 ? -1 : 0}
                className={`cb-focus w-full h-36 sm:h-44 rounded-[28px] bg-gradient-to-br ${tint} border-4 border-white flex flex-col items-center justify-center gap-2`}
              >
                <span className="text-5xl sm:text-6xl drop-shadow-md">
                  {emoji}
                </span>
                <span className="font-bold text-sm sm:text-base">{name}</span>
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const CategoryNav = () => {
  const [activeId, setActiveId] = useState("today-special");
  const barRef = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    foodCategories.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    const btn = bar?.querySelector(`[data-id="${activeId}"]`);
    if (btn) {
      bar.scrollTo({
        left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  return (
    <nav
      aria-label="Food categories"
      className="sticky top-[130px] md:top-[72px] z-30 mt-14 bg-white/90 backdrop-blur-lg border-y border-orange-100"
    >
      <div
        ref={barRef}
        className="cb-scroll relative max-w-7xl mx-auto flex gap-2 overflow-x-auto px-4 sm:px-6 py-3"
      >
        {foodCategories.map(({ id, name, emoji }) => (
          <button
            key={id}
            data-id={id}
            onClick={() => scrollToSection(id)}
            className={`cb-focus shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
              activeId === id
                ? "bg-gradient-to-r from-orange-500 to-rose-400 text-white"
                : "hover:bg-orange-50"
            }`}
          >
            <span>{emoji}</span>
            {name}
          </button>
        ))}
      </div>
    </nav>
  );
};

export const HeroProduct = () => {
  const dispatch = useDispatch();
  const { state, key } = useLocation();

  useEffect(() => {
    dispatch(getCartThunk());
  }, [dispatch]);

  // Footer se doosre page se aane par sahi section tak scroll karo
  useEffect(() => {
    if (!state?.scrollTo) return;

    // Do baar scroll: data late load ho to position theek ho jaye
    const timers = [100, 700].map((ms) =>
      setTimeout(() => scrollToSection(state.scrollTo), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [state, key]);

  return (
    <div className="cb-body w-full min-w-0 overflow-x-clip bg-[#fffaf7] text-[#3b2416]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .cb-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .cb-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }

        .cb-reveal { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; transition-delay: var(--d, 0ms); }
        .cb-reveal.is-in { opacity: 1; transform: none; }

        .cb-word { display: inline-block; padding-bottom: .12em; animation: cbWord .5s ease both; }
        @keyframes cbWord { from { opacity: 0; transform: translateY(40%); } to { opacity: 1; transform: none; } }

        .cb-loop-up { animation: cbUp 22s linear infinite; }
        .cb-loop-down { animation: cbUp 22s linear infinite reverse; }
        .cb-col:hover > div { animation-play-state: paused; }
        @keyframes cbUp { from { transform: translateY(0); } to { transform: translateY(-50%); } }

        .cb-marquee { animation: cbSide 40s linear infinite; }
        @keyframes cbSide { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        .cb-fade { -webkit-mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent); mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent); }
        .cb-scroll { scrollbar-width: none; }
        .cb-scroll::-webkit-scrollbar { display: none; }
        .cb-focus:focus-visible { outline: 3px solid #ffb86b; outline-offset: -3px; }

        @media (prefers-reduced-motion: reduce) {
          .cb-reveal { opacity: 1; transform: none; transition: none; }
          .cb-word, .cb-loop-up, .cb-loop-down, .cb-marquee { animation: none; }
        }
      `}</style>

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff0e2] via-[#fffaf5] to-[#ffe6ee]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white shadow-sm px-4 py-1.5 text-sm font-semibold text-orange-700">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Canteen is open
            </span>

            <h1 className="cb-display mt-6 text-[2.8rem] sm:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight">
              Skip the queue,
              <br />
              enjoy your
              <span className="block">
                <RotatingWord />
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base md:text-lg text-[#7a5a45] leading-relaxed">
              Your favourite campus meals, snacks and drinks in one place. Order
              online and pick up your food without the wait.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("today-special")}
                className="cb-focus inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white px-7 py-3.5 font-bold shadow-lg shadow-orange-300/60 hover:-translate-y-0.5 transition"
              >
                Order now <ArrowRight size={19} />
              </button>
              <button
                onClick={() => scrollToSection("fast-food")}
                className="cb-focus inline-flex items-center gap-2 rounded-full bg-white border border-orange-100 hover:border-orange-300 px-6 py-3.5 font-semibold transition"
              >
                <Flame size={18} className="text-orange-500" /> Popular food
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white/80 shadow-sm px-2 py-3 text-center"
                >
                  <p className="cb-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs text-[#8a6a52]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cb-fade grid grid-cols-2 gap-4 h-[360px] sm:h-[480px]">
            <FoodColumn items={foodCategories.slice(0, 4)} />
            <FoodColumn items={foodCategories.slice(4)} reverse />
          </div>
        </div>
      </section>

      {/* ===== TEXT STRIP ===== */}
      <div className="w-full overflow-hidden bg-gradient-to-r from-orange-500 to-rose-400 py-3">
        <div className="cb-marquee flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} aria-hidden={copy > 0} className="flex shrink-0">
              {foodCategories.map(({ id, name, emoji }) => (
                <span
                  key={id}
                  className="cb-display flex items-center gap-2 px-7 text-lg font-bold text-white whitespace-nowrap"
                >
                  <span>{emoji}</span>
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===== PERKS ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {perks.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 90}>
            <div className="h-full rounded-3xl bg-white border border-orange-100 p-5 shadow-sm hover:shadow-xl hover:shadow-orange-100 hover:-translate-y-1 transition duration-300">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-orange-100 text-orange-600">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-[#8a6a52]">{text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <CategoryNav />

      {/* ===== FOOD SECTIONS ===== */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-14 min-w-0">
        {foodCategories.map(({ id, Section }) => (
          <section
            key={id}
            id={id}
            className="w-full min-w-0 scroll-mt-52 md:scroll-mt-40"
          >
            <Reveal>
              <Section />
            </Reveal>
          </section>
        ))}
      </main>

      {/* ===== HOW IT WORKS ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="rounded-[32px] bg-gradient-to-br from-[#ffe8d6] to-[#ffe0e8] p-6 sm:p-10">
          <h2 className="cb-display text-3xl sm:text-4xl font-extrabold text-center">
            How it <span className="text-orange-500">works</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120}>
                <div className="relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-sm">
                  <span className="cb-display absolute -top-3 right-3 text-8xl font-extrabold text-orange-100">
                    {i + 1}
                  </span>
                  <Icon size={28} className="relative text-orange-500" />
                  <h3 className="relative mt-4 text-lg font-bold">{title}</h3>
                  <p className="relative mt-1 text-sm text-[#8a6a52]">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
