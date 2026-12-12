import React, { useEffect, useRef, useState } from "react";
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
  Star,
  Wallet,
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
  { icon: CupSoda, title: "Hot & cold drinks", text: "Chai, coffee, shakes" },
  { icon: Wallet, title: "Campus prices", text: "Easy on the pocket" },
];

const rotatingWords = ["meals", "snacks", "chai", "shakes", "desserts"];

const orbitEmojis = ["🍔", "🍕", "☕", "🍰", "🍟", "🥪"];

// Sample numbers (apne real numbers se replace kar lena)
const stats = [
  { value: 50, suffix: "+", label: "Menu items" },
  { value: 8, suffix: " min", label: "Avg. wait time" },
  { value: 1000, suffix: "+", label: "Happy students" },
];

const steps = [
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
];

/* ---------- Scroll reveal wrapper ---------- */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--d": `${delay}ms` }}
      className={`cb-reveal ${inView ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

/* ---------- Count-up number ---------- */
const Counter = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();

      const start = performance.now();
      const duration = 1400;

      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

export const HeroProduct = () => {
  const dispatch = useDispatch();
  const [activeId, setActiveId] = useState("today-special");
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);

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

  // Headline ka rotating word
  useEffect(() => {
    const t = setInterval(
      () => setWordIndex((i) => (i + 1) % rotatingWords.length),
      2200,
    );
    return () => clearInterval(t);
  }, []);

  // Page scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="cb-body w-full min-w-0 overflow-x-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .cb-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .cb-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        /* Scroll reveal */
        .cb-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity .7s ease, transform .8s cubic-bezier(.2,.7,.2,1);
          transition-delay: var(--d, 0ms);
        }
        .cb-reveal.is-in { opacity: 1; transform: none; }

        /* Hero entrance */
        .cb-up { opacity: 0; animation: cbUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes cbUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

        /* Gradient animated text */
        .cb-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: cbGradient 6s linear infinite;
        }
        @keyframes cbGradient { to { background-position: 250% 0; } }

        /* Rotating word */
        .cb-word { display: inline-block; animation: cbWord .55s cubic-bezier(.2,.7,.2,1); }
        @keyframes cbWord {
          from { opacity: 0; transform: translateY(60%) rotateX(-40deg); filter: blur(4px); }
          to { opacity: 1; transform: none; filter: blur(0); }
        }

        /* Blobs */
        .cb-blob { animation: cbBlob 14s ease-in-out infinite; }
        @keyframes cbBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-24px) scale(1.1); }
          66% { transform: translate(-24px,22px) scale(.94); }
        }

        /* Orbit */
        .cb-spin { animation: cbSpin 28s linear infinite; }
        .cb-spin-rev { animation: cbSpin 28s linear infinite reverse; }
        @keyframes cbSpin { to { transform: rotate(360deg); } }

        .cb-float { animation: cbFloat 5s ease-in-out infinite; }
        .cb-float-2 { animation: cbFloat 6.5s ease-in-out infinite reverse; }
        @keyframes cbFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .cb-pulse-ring { animation: cbPulseRing 2.6s ease-out infinite; }
        @keyframes cbPulseRing {
          0% { transform: scale(.85); opacity: .6; }
          100% { transform: scale(1.35); opacity: 0; }
        }

        .cb-bar { animation: cbBar 3.5s ease-in-out infinite; transform-origin: left; }
        @keyframes cbBar {
          0% { transform: scaleX(.1); }
          70%, 100% { transform: scaleX(.85); }
        }

        /* Marquee */
        .cb-marquee { animation: cbMarquee 28s linear infinite; }
        .cb-marquee-wrap:hover .cb-marquee { animation-play-state: paused; }
        @keyframes cbMarquee { to { transform: translateX(-50%); } }

        /* Button shine */
        .cb-shine { position: relative; overflow: hidden; }
        .cb-shine::after {
          content: "";
          position: absolute;
          top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: cbShine 3.2s ease-in-out infinite;
        }
        @keyframes cbShine { 0% { left: -75%; } 55%, 100% { left: 130%; } }

        /* Dotted pattern */
        .cb-dots {
          background-image: radial-gradient(rgba(234,88,12,.18) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        .cb-scroll { scrollbar-width: none; }
        .cb-scroll::-webkit-scrollbar { display: none; }

        .cb-focus:focus-visible { outline: 3px solid #ffb86b; outline-offset: 2px; }

        @media (prefers-reduced-motion: reduce) {
          .cb-reveal, .cb-up { opacity: 1; transform: none; animation: none; transition: none; }
          .cb-blob, .cb-spin, .cb-spin-rev, .cb-float, .cb-float-2,
          .cb-pulse-ring, .cb-bar, .cb-marquee, .cb-shine::after,
          .cb-gradient-text, .cb-word { animation: none; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff3e4] to-[#fffaf5]">
        {/* background decor */}
        <div className="cb-dots absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="cb-blob absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-orange-300/40 blur-3xl" />
        <div
          className="cb-blob absolute top-10 right-[-6rem] w-[24rem] h-[24rem] rounded-full bg-amber-300/40 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="cb-blob absolute bottom-[-8rem] left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-300/30 blur-3xl"
          style={{ animationDelay: "-9s" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-24 md:pb-28 grid grid-cols-1 lg:grid-cols-2 items-center gap-14">
          {/* LEFT */}
          <div className="max-w-xl">
            <div
              className="cb-up inline-flex items-center gap-2 bg-white border border-orange-200 rounded-full pl-3 pr-4 py-1.5 text-sm font-semibold text-orange-700 shadow-sm"
              style={{ "--d": "50ms" }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-70 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              Canteen is open · Order now
            </div>

            <h1
              className="cb-display cb-up mt-6 text-[2.8rem] sm:text-6xl md:text-7xl font-extrabold leading-[1.03] tracking-tight"
              style={{ "--d": "150ms" }}
            >
              Skip the queue,
              <br />
              enjoy your{" "}
              <span className="block mt-1">
                <span key={wordIndex} className="cb-word cb-gradient-text">
                  {rotatingWords[wordIndex]}
                </span>
                <span className="text-orange-500">.</span>
              </span>
            </h1>

            <p
              className="cb-up mt-6 max-w-md text-[#6b4a35] text-base md:text-lg leading-relaxed"
              style={{ "--d": "300ms" }}
            >
              Campus ke favourite meals, snacks aur drinks, ek jagah. Order
              karo, token lo, aur seedha apna khana uthao.
            </p>

            <div
              className="cb-up flex flex-wrap gap-3 mt-8"
              style={{ "--d": "450ms" }}
            >
              <button
                onClick={() => scrollToSection("today-special")}
                className="cb-focus cb-shine group inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-7 py-3.5 rounded-full font-bold shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 active:scale-[0.98] transition"
              >
                Explore menu
                <ArrowRight
                  size={19}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <button
                onClick={() => scrollToSection("fast-food")}
                className="cb-focus inline-flex items-center gap-2 bg-white border border-orange-200 text-[#7c2d0a] px-6 py-3.5 rounded-full font-semibold hover:bg-orange-50 hover:border-orange-400 hover:-translate-y-0.5 active:scale-[0.98] transition"
              >
                <Flame size={18} className="text-orange-500" />
                Popular food
              </button>
            </div>

            {/* stats */}
            <div
              className="cb-up mt-10 grid grid-cols-3 gap-4 max-w-md"
              style={{ "--d": "600ms" }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="border-l-2 border-orange-300 pl-3"
                >
                  <p className="cb-display text-2xl sm:text-3xl font-extrabold text-[#2b1608]">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs text-[#8a6a52] font-medium mt-0.5">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: ORBIT */}
          <div
            className="cb-up flex justify-center lg:justify-end"
            style={{ "--d": "300ms" }}
          >
            <div className="relative w-[290px] h-[290px] sm:w-[400px] sm:h-[400px]">
              {/* pulse rings */}
              <div className="cb-pulse-ring absolute inset-6 rounded-full border-2 border-orange-300" />
              <div
                className="cb-pulse-ring absolute inset-6 rounded-full border-2 border-orange-300"
                style={{ animationDelay: "1.3s" }}
              />

              {/* dashed orbit ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-orange-300/70" />

              {/* center plate */}
              <div className="absolute inset-[22%] rounded-full bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 shadow-2xl shadow-orange-500/40 grid place-items-center">
                <div className="absolute inset-3 rounded-full border border-white/30" />
                <span className="cb-float text-6xl sm:text-8xl drop-shadow-lg">
                  🍛
                </span>
              </div>

              {/* orbiting emojis */}
              <div className="cb-spin absolute inset-0">
                {orbitEmojis.map((emoji, i) => {
                  const angle = (i / orbitEmojis.length) * 2 * Math.PI;
                  return (
                    <div
                      key={emoji}
                      className="absolute"
                      style={{
                        left: `${50 + 50 * Math.cos(angle)}%`,
                        top: `${50 + 50 * Math.sin(angle)}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <div className="cb-spin-rev grid place-items-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white shadow-xl shadow-orange-900/10 text-2xl sm:text-3xl">
                        {emoji}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* floating chip: rating */}
              <div className="cb-float-2 absolute -top-2 -right-2 sm:right-0 bg-white rounded-2xl shadow-xl shadow-orange-900/10 px-3.5 py-2.5 flex items-center gap-2">
                <span className="grid place-items-center w-8 h-8 rounded-full bg-amber-100 text-amber-500">
                  <Star size={16} fill="currentColor" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-extrabold">4.8 / 5</p>
                  <p className="text-[10px] text-[#8a6a52] font-medium">
                    Student rated
                  </p>
                </div>
              </div>

              {/* floating chip: token */}
              <div className="cb-float absolute -bottom-3 -left-3 sm:left-0 w-48 bg-[#2b1608] text-white rounded-2xl shadow-2xl shadow-black/30 px-4 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-orange-200/80 font-semibold">
                    Order token
                  </p>
                  <p className="cb-display text-lg font-extrabold">#42</p>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div className="cb-bar h-full w-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300" />
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-green-300">
                  <Timer size={13} />
                  Ready in 8 min
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <section className="relative z-10 -mt-10 md:-mt-12">
        <div className="cb-marquee-wrap -rotate-1 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 py-3.5 shadow-xl shadow-orange-900/20 overflow-hidden">
          <div className="cb-marquee flex w-max">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {foodCategories.map(({ id, name, icon: Icon }) => (
                  <span
                    key={`${dup}-${id}`}
                    className="flex items-center gap-3 px-6 text-white font-bold text-sm md:text-base whitespace-nowrap"
                  >
                    <Icon size={18} className="text-amber-200" />
                    {name}
                    <span className="text-amber-200">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PERKS ================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90}>
              <div className="group h-full flex items-center gap-3 bg-white rounded-2xl border border-orange-100 p-4 shadow-sm hover:shadow-xl hover:shadow-orange-900/10 hover:-translate-y-1.5 hover:border-orange-300 transition-all duration-300">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-orange-50 text-orange-600 shrink-0 group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                  <Icon size={21} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm md:text-[15px] truncate">
                    {title}
                  </h3>
                  <p className="text-xs text-[#8a6a52] truncate">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= STICKY CATEGORY NAV ================= */}
      {/* Navbar ki height ke hisaab se top value adjust kar lena */}
      <nav
        aria-label="Food categories"
        className="sticky top-[118px] md:top-[72px] z-30 mt-10 bg-[#fffaf5]/85 backdrop-blur-lg border-y border-orange-100"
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
                  className={`cb-focus shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold border transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30 scale-105"
                      : "bg-white text-[#4a2a14] border-orange-100 hover:border-orange-400 hover:text-orange-700 hover:-translate-y-0.5"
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
        <section
          id="today-special"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <TodaySpecial />
          </Reveal>
        </section>

        <section
          id="breakfast"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <Breakfast />
          </Reveal>
        </section>

        <section
          id="meals"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <Meals />
          </Reveal>
        </section>

        <section
          id="snacks"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <Snacks />
          </Reveal>
        </section>

        <section
          id="beverages"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <Beverages />
          </Reveal>
        </section>

        <section
          id="desserts"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <Desserts />
          </Reveal>
        </section>

        <section
          id="fast-food"
          className="w-full min-w-0 scroll-mt-44 md:scroll-mt-36"
        >
          <Reveal>
            <FastFood />
          </Reveal>
        </section>
      </main>

      {/* ================= BOTTOM BANNER ================= */}
      <section className="px-4 sm:px-6 pb-12">
        <Reveal>
          <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#2b1608] text-white px-6 sm:px-10 md:px-14 py-10 md:py-14">
            {/* glows */}
            <div className="cb-blob pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-orange-500/30 blur-3xl" />
            <div
              className="cb-blob pointer-events-none absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-amber-400/20 blur-3xl"
              style={{ animationDelay: "-6s" }}
            />
            <div className="cb-dots absolute inset-0 opacity-20" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-center">
              {/* LEFT */}
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-orange-300 bg-white/10 border border-white/10 rounded-full px-3 py-1.5">
                  <Sparkles size={14} />
                  How it works
                </span>

                <h2 className="cb-display mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.08] tracking-tight">
                  Hungry?{" "}
                  <span className="cb-gradient-text">Skip the queue.</span>
                </h2>

                <p className="mt-4 text-orange-100/80 text-base md:text-lg leading-relaxed">
                  Pick your food from today's menu, place your order, and
                  collect it as soon as your token is called.
                </p>

                <button
                  onClick={() => scrollToSection("today-special")}
                  className="cb-focus cb-shine group mt-7 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-orange-900/40 hover:-translate-y-0.5 active:scale-[0.98] transition"
                >
                  Order today's special
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>

              {/* RIGHT: steps */}
              <ol className="relative space-y-3">
                <div className="absolute left-[2.15rem] top-10 bottom-10 w-px border-l-2 border-dashed border-orange-400/30" />
                {steps.map(({ icon: Icon, title, text }, index) => (
                  <Reveal key={title} delay={index * 140}>
                    <li className="group relative flex items-center gap-4 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-4 hover:bg-white/[0.1] hover:border-orange-400/40 hover:translate-x-1 transition-all duration-300">
                      <span className="relative grid place-items-center w-11 h-11 rounded-xl bg-orange-500/20 text-orange-300 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <Icon size={22} />
                      </span>

                      <div className="min-w-0">
                        <p className="font-bold text-[15px]">
                          <span className="text-orange-300 mr-1.5">
                            {index + 1}.
                          </span>
                          {title}
                        </p>
                        <p className="text-sm text-orange-100/70 mt-0.5">
                          {text}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
