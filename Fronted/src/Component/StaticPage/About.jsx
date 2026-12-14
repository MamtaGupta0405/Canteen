import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Leaf,
  Timer,
  Wallet,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { Navbar } from "./NavBar";

const values = [
  {
    icon: Leaf,
    title: "Fresh always",
    text: "Food is cooked when you order, not hours before.",
  },
  {
    icon: Timer,
    title: "No long queues",
    text: "Order online and pick up between classes.",
  },
  {
    icon: Wallet,
    title: "Student prices",
    text: "Tasty food that is easy on your pocket.",
  },
  {
    icon: ShieldCheck,
    title: "Clean kitchen",
    text: "Hygiene comes first, in every single order.",
  },
];

// Sample numbers: apne real numbers daal do
const stats = [
  { value: "50+", label: "Menu items" },
  { value: "8 min", label: "Average wait" },
  { value: "1000+", label: "Happy students" },
  { value: "6 days", label: "Open every week" },
];

const promises = [
  "Freshly prepared meals every day",
  "Snacks and drinks for every break",
  "Simple ordering from your phone",
];

const floating = [
  { emoji: "🍔", pos: "top-2 left-4", delay: "0s" },
  { emoji: "☕", pos: "top-10 right-2", delay: "-1.5s" },
  { emoji: "🍰", pos: "bottom-12 left-0", delay: "-3s" },
  { emoji: "🥤", pos: "bottom-0 right-10", delay: "-2s" },
];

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
      style={{ transitionDelay: `${delay}ms` }}
      className={`ab-reveal h-full ${inView ? "is-in" : ""}`}
    >
      {children}
    </div>
  );
};

export const About = () => {
  return (
    <div className="ab-body w-full overflow-x-clip bg-[#fffaf7] text-[#3b2416]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .ab-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .ab-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }

        .ab-reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
        .ab-reveal.is-in { opacity: 1; transform: none; }

        .ab-float { animation: abFloat 4.5s ease-in-out infinite; }
        @keyframes abFloat { 0%,100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-14px) rotate(4deg); } }

        @media (prefers-reduced-motion: reduce) {
          .ab-reveal { opacity: 1; transform: none; transition: none; }
          .ab-float { animation: none; }
        }
      `}</style>

      <Navbar />

      {/* ===== HERO ===== */}
      <section className="bg-gradient-to-br from-[#fff0e2] via-[#fffaf5] to-[#ffe6ee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white shadow-sm px-4 py-1.5 text-sm font-semibold text-orange-700">
              <Heart size={15} className="fill-rose-500 text-rose-500" />
              About CampusBite
            </span>

            <h1 className="ab-display mt-6 text-5xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight">
              Good food,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500 pb-2">
                happy campus.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#7a5a45]">
              CampusBite makes canteen food simple. Choose what you love, order
              in seconds and spend your break with friends, not in a queue.
            </p>
          </div>

          <div className="relative h-80 sm:h-96 grid place-items-center">
            <div className="grid place-items-center w-60 h-60 sm:w-72 sm:h-72 rounded-full bg-gradient-to-br from-orange-400 to-rose-400 shadow-2xl shadow-orange-300/60 border-8 border-white">
              <span className="text-8xl sm:text-9xl drop-shadow-lg">🍛</span>
            </div>

            {floating.map(({ emoji, pos, delay }) => (
              <span
                key={emoji}
                aria-hidden="true"
                style={{ animationDelay: delay }}
                className={`ab-float absolute ${pos} grid place-items-center w-20 h-20 rounded-3xl bg-white shadow-xl shadow-orange-100 text-4xl`}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STORY ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <Reveal>
          <h2 className="ab-display text-3xl sm:text-4xl font-extrabold">
            Why we <span className="text-orange-500">started</span>
          </h2>
          <p className="mt-4 leading-relaxed text-[#7a5a45]">
            Short breaks and long lines do not go together. We wanted students
            to get fresh, affordable food without missing a class or skipping a
            meal. So we brought the canteen menu online.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <ul className="rounded-[32px] bg-gradient-to-br from-[#ffe8d6] to-[#ffe0e8] p-6 sm:p-8 space-y-3">
            {promises.map((text) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 font-semibold shadow-sm"
              >
                <CheckCircle2 className="shrink-0 text-green-500" />
                {text}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ===== VALUES ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="ab-display text-center text-3xl sm:text-4xl font-extrabold">
          What we <span className="text-orange-500">care about</span>
        </h2>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="group h-full rounded-3xl bg-white border border-orange-100 p-6 shadow-sm hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-100 transition duration-300">
                <span className="grid place-items-center w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-6 transition duration-300">
                  <Icon size={26} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8a6a52]">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-gradient-to-r from-orange-500 to-rose-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="ab-display text-4xl sm:text-5xl font-extrabold">
                {value}
              </p>
              <p className="mt-1 text-sm font-semibold text-white/85">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <Reveal>
          <div className="rounded-[32px] bg-[#1a0e06] px-6 py-12 text-center text-white">
            <h2 className="ab-display text-3xl sm:text-4xl font-extrabold">
              Feeling hungry? 😋
            </h2>
            <p className="mt-3 text-[#c9ad98]">
              Your next favourite bite is waiting.
            </p>
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0 })}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-7 py-3.5 font-bold hover:-translate-y-0.5 transition"
            >
              Order now <ArrowRight size={19} />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
