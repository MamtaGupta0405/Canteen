import React, { useEffect, useRef, useState } from "react";
import {
  FaUtensils,
  FaHome,
  FaInfoCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaClock,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

import { Link, useLocation, useNavigate } from "react-router-dom";

// Jis route par HeroProduct render hota hai, wo yahan likho
const MENU_PATH = "/";

const MARQUEE_ITEMS = [
  "🍔 Burgers",
  "☕ Chai & Coffee",
  "🍰 Desserts",
  "🥪 Sandwiches",
  "🍟 Fries",
  "🥤 Cold Drinks",
  "🍜 Noodles",
  "🍕 Pizza",
  "🍩 Donuts",
];

// Footer ke andar upar uthte hue food emojis
const PARTICLES = [
  { e: "🍔", left: "8%", dur: "14s", delay: "0s", size: "1.6rem" },
  { e: "🍟", left: "24%", dur: "18s", delay: "-6s", size: "1.4rem" },
  { e: "☕", left: "42%", dur: "16s", delay: "-3s", size: "1.5rem" },
  { e: "🍕", left: "60%", dur: "20s", delay: "-9s", size: "1.6rem" },
  { e: "🍩", left: "78%", dur: "15s", delay: "-4s", size: "1.4rem" },
  { e: "🥤", left: "92%", dur: "19s", delay: "-11s", size: "1.5rem" },
];

const socials = [
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: FaTwitter, label: "Twitter", href: "#" },
];

const quickLinks = [
  { to: "/", label: "Home", icon: FaHome },
  { to: "/about", label: "About Us", icon: FaInfoCircle },
  { to: "/contact", label: "Contact Us", icon: FaPhoneAlt },
  { to: "/", label: "Our Menu", icon: FaUtensils },
];

const categories = [
  { id: "breakfast", label: "Breakfast", emoji: "🥞" },
  { id: "meals", label: "Meals", emoji: "🍛" },
  { id: "snacks", label: "Snacks", emoji: "🍟" },
  { id: "desserts", label: "Desserts", emoji: "🍰" },
];

const contacts = [
  { icon: FaMapMarkerAlt, text: "College Campus, India" },
  { icon: FaEnvelope, text: "support@campusbite.com" },
  { icon: FaPhoneAlt, text: "+91 98765 43210" },
  { icon: FaClock, text: "Mon - Sat: 9 AM - 8 PM" },
];

export const Footer = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Footer screen par aate hi entrance animation chalao
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const goToSection = (id) => {
    if (pathname === MENU_PATH) {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(MENU_PATH, { state: { scrollTo: id } });
    }
  };

  return (
    <footer
      ref={ref}
      className={`ft-body relative overflow-hidden bg-[#1a0e06] text-[#e7d3c4] ${
        visible ? "ft-in" : ""
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .ft-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .ft-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        /* ---------- Entrance (starts when footer is visible) ---------- */
        .ft-up { opacity: 0; transform: translateY(28px); }
        .ft-in .ft-up {
          animation: ftUp .8s cubic-bezier(.2,.7,.2,1) forwards;
          animation-delay: var(--d, 0ms);
        }
        @keyframes ftUp { to { opacity: 1; transform: none; } }

        /* ---------- Marquee ---------- */
        .ft-marquee { display: flex; width: max-content; animation: ftMarquee 30s linear infinite; }
        .ft-marquee-wrap:hover .ft-marquee { animation-play-state: paused; }
        @keyframes ftMarquee { to { transform: translateX(-50%); } }

        /* ---------- Glow blobs ---------- */
        .ft-blob { animation: ftBlob 14s ease-in-out infinite; }
        @keyframes ftBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(40px,-30px) scale(1.12); }
          66% { transform: translate(-30px,26px) scale(.92); }
        }

        /* ---------- Rising emojis ---------- */
        .ft-rise {
          position: absolute; bottom: -2rem; opacity: 0;
          animation: ftRise var(--dur, 16s) linear infinite;
          animation-delay: var(--delay, 0s);
        }
        @keyframes ftRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          12%  { opacity: .28; }
          88%  { opacity: .28; }
          100% { transform: translateY(-34rem) rotate(300deg); opacity: 0; }
        }

        /* ---------- Gradient text ---------- */
        .ft-gradient-text {
          background: linear-gradient(90deg, #fb923c, #fbbf24, #fb7185, #fb923c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: ftGradient 5s linear infinite;
        }
        @keyframes ftGradient { to { background-position: 250% 0; } }

        /* ---------- Floating / wiggle ---------- */
        .ft-float { animation: ftFloat 4.5s ease-in-out infinite; }
        @keyframes ftFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

        .ft-heart { display: inline-block; animation: ftHeart 1.3s ease-in-out infinite; }
        @keyframes ftHeart {
          0%, 100% { transform: scale(1); }
          15% { transform: scale(1.3); }
          30% { transform: scale(1); }
          45% { transform: scale(1.22); }
        }

        .ft-dot-pulse { animation: ftPulse 2s ease-in-out infinite; }
        @keyframes ftPulse {
          0% { box-shadow: 0 0 0 0 rgba(74,222,128,.6); }
          70%, 100% { box-shadow: 0 0 0 9px rgba(74,222,128,0); }
        }

        /* ---------- Shimmer line on top ---------- */
        .ft-line {
          background: linear-gradient(90deg, transparent, #f97316, #fbbf24, #f97316, transparent);
          background-size: 200% 100%;
          animation: ftLine 4s linear infinite;
        }
        @keyframes ftLine { to { background-position: -200% 0; } }

        /* ---------- Dots ---------- */
        .ft-dots {
          background-image: radial-gradient(rgba(251,146,60,.16) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
          animation: ftDots 30s linear infinite;
        }
        @keyframes ftDots { to { background-position: 220px 220px; } }

        /* ---------- Link underline grow ---------- */
        .ft-link { position: relative; }
        .ft-link::after {
          content: ""; position: absolute; left: 0; bottom: -3px;
          height: 2px; width: 100%;
          background: linear-gradient(90deg, #f97316, #fbbf24);
          transform: scaleX(0); transform-origin: left;
          transition: transform .3s ease;
        }
        .ft-link:hover::after { transform: scaleX(1); }

        :focus-visible { outline: 2px solid #fb923c; outline-offset: 3px; border-radius: 6px; }

        @media (prefers-reduced-motion: reduce) {
          .ft-up { opacity: 1; transform: none; }
          .ft-in .ft-up { animation: none; }
          .ft-marquee, .ft-blob, .ft-gradient-text, .ft-float, .ft-heart,
          .ft-dot-pulse, .ft-line, .ft-dots { animation: none; }
          .ft-rise { display: none; }
        }
      `}</style>

      {/* Shimmering top line */}
      <div className="ft-line absolute top-0 left-0 right-0 h-[3px]" />

      {/* Background decor */}
      <div className="ft-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="ft-blob pointer-events-none absolute -top-24 -left-24 w-[22rem] h-[22rem] rounded-full bg-orange-500/20 blur-3xl" />
      <div
        className="ft-blob pointer-events-none absolute top-1/3 -right-24 w-[20rem] h-[20rem] rounded-full bg-amber-500/15 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="ft-blob pointer-events-none absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-500/10 blur-3xl"
        style={{ animationDelay: "-10s" }}
      />

      {/* Rising food particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="ft-rise"
            style={{
              left: p.left,
              fontSize: p.size,
              "--dur": p.dur,
              "--delay": p.delay,
            }}
          >
            {p.e}
          </span>
        ))}
      </div>

      {/* Marquee strip */}
      <div
        className="ft-marquee-wrap relative border-b border-orange-500/20 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 py-3 overflow-hidden"
        aria-hidden="true"
      >
        <div className="ft-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="mx-7 whitespace-nowrap text-sm font-bold text-[#2b1608]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Logo and About */}
          <div className="ft-up" style={{ "--d": "0ms" }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="ft-float bg-gradient-to-br from-orange-500 to-amber-500 p-3 rounded-2xl shadow-lg shadow-orange-500/30">
                <FaUtensils size={22} className="text-white" />
              </div>

              <h2 className="ft-display text-2xl font-extrabold tracking-tight text-white">
                Campus<span className="ft-gradient-text">Bite</span>
              </h2>
            </div>

            <p className="text-sm leading-7 text-[#c9ad98]">
              Fresh, delicious and affordable food for every student. Order your
              favourite meals and enjoy hassle-free campus dining.
            </p>

            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid place-items-center w-11 h-11 rounded-2xl bg-white/5 border border-white/10 text-lg text-[#e7d3c4] hover:bg-gradient-to-br hover:from-orange-500 hover:to-amber-500 hover:text-white hover:border-transparent hover:-translate-y-1.5 hover:rotate-6 hover:shadow-lg hover:shadow-orange-500/40 transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="ft-up" style={{ "--d": "120ms" }}>
            <h3 className="ft-display text-lg font-extrabold text-white mb-6 flex items-center gap-3">
              Quick Links
              <span className="h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
            </h3>

            <ul className="space-y-3.5 text-sm">
              {quickLinks.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={scrollTop}
                    className="group inline-flex items-center gap-3 text-[#c9ad98] hover:text-white hover:translate-x-1.5 transition-all duration-300"
                  >
                    <span className="grid place-items-center w-8 h-8 rounded-xl bg-white/5 text-orange-400 group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                      <Icon size={13} />
                    </span>
                    <span className="ft-link">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="ft-up" style={{ "--d": "240ms" }}>
            <h3 className="ft-display text-lg font-extrabold text-white mb-6 flex items-center gap-3">
              Food Categories
              <span className="h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
            </h3>

            <ul className="space-y-3.5 text-sm">
              {categories.map(({ id, label, emoji }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goToSection(id)}
                    className="group inline-flex items-center gap-3 cursor-pointer text-[#c9ad98] hover:text-white hover:translate-x-1.5 transition-all duration-300"
                  >
                    <span className="grid place-items-center w-8 h-8 rounded-xl bg-white/5 text-base group-hover:bg-orange-500/20 group-hover:scale-125 group-hover:-rotate-12 transition-all duration-300">
                      {emoji}
                    </span>
                    <span className="ft-link">{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="ft-up" style={{ "--d": "360ms" }}>
            <h3 className="ft-display text-lg font-extrabold text-white mb-6 flex items-center gap-3">
              Contact Us
              <span className="h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
            </h3>

            <ul className="space-y-4 text-sm text-[#c9ad98]">
              {contacts.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="group flex items-center gap-3 hover:text-white transition-colors duration-300"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-orange-400 shrink-0 group-hover:bg-orange-500 group-hover:text-white group-hover:border-transparent group-hover:scale-110 transition-all duration-300">
                    <Icon size={14} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-500/10 border border-green-500/25 px-3.5 py-1.5 text-xs font-bold text-green-400">
              <span className="ft-dot-pulse w-2 h-2 rounded-full bg-green-400" />
              Canteen is serving fresh food
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className="ft-up border-t border-dashed border-white/15 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[#9c8372]"
          style={{ "--d": "480ms" }}
        >
          <p>© {new Date().getFullYear()} CampusBite. All rights reserved.</p>

          <p className="flex items-center gap-2">
            Made with <FaHeart className="ft-heart text-rose-500" /> for
            Students
          </p>

          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 pl-4 pr-1.5 py-1.5 text-xs font-bold text-[#e7d3c4] hover:bg-orange-500 hover:text-white hover:border-transparent hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/40 active:scale-95 transition-all duration-300"
          >
            Back to top
            <span className="grid place-items-center w-7 h-7 rounded-full bg-orange-500 text-white group-hover:bg-white group-hover:text-orange-600 transition-colors duration-300">
              <FaArrowUp
                size={11}
                className="group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
