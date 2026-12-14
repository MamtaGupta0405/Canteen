import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  Utensils,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
  UserPlus,
  Loader2,
  ShieldCheck,
  Zap,
  Clock,
  Flame,
  Star,
} from "lucide-react";

import { loginThunk } from "../../Store/User/UserApi";

// Background mein upar uthte hue food emojis
const PARTICLES = [
  { e: "🍔", left: "6%", dur: "16s", delay: "0s", size: "2rem" },
  { e: "🍕", left: "18%", dur: "20s", delay: "-6s", size: "1.6rem" },
  { e: "🍟", left: "32%", dur: "17s", delay: "-3s", size: "1.8rem" },
  { e: "☕", left: "46%", dur: "22s", delay: "-10s", size: "1.7rem" },
  { e: "🍩", left: "60%", dur: "18s", delay: "-8s", size: "2rem" },
  { e: "🥪", left: "74%", dur: "21s", delay: "-2s", size: "1.7rem" },
  { e: "🍰", left: "86%", dur: "19s", delay: "-12s", size: "1.9rem" },
  { e: "🥤", left: "94%", dur: "23s", delay: "-5s", size: "1.6rem" },
];

// Center ke around ghoomte hue items
const ORBIT = [
  { e: "☕", a: 0 },
  { e: "🍰", a: 72 },
  { e: "🍟", a: 144 },
  { e: "🥪", a: 216 },
  { e: "🍩", a: 288 },
];

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const isValidEmail = (email) => EMAIL_REGEX.test(email.trim());

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const emailValid = isValidEmail(formData.email);
  const showEmailError =
    emailTouched && formData.email.trim().length > 0 && !emailValid;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailTouched(true);

    if (!isValidEmail(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!formData.password) {
      toast.error("Please enter your password");
      return;
    }

    try {
      setLoading(true);

      const response = await dispatch(
        loginThunk({
          ...formData,
          email: formData.email.trim(),
        }),
      ).unwrap();

      if (response?.token) {
        localStorage.setItem("token", response.token);
      }

      toast.success(response.message || "Login successful!");

      navigate("/");
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 text-[#2b1608] placeholder:text-[#b8998a] outline-none transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-orange-500/10";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-300";

  return (
    <div className="lg-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .lg-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .lg-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .lg-up { opacity: 0; animation: lgUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes lgUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }

        .lg-pop { opacity: 0; animation: lgPop .8s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes lgPop { from { opacity: 0; transform: scale(.88) translateY(24px); } to { opacity: 1; transform: none; } }

        .lg-slide-left { opacity: 0; animation: lgSlideL .9s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes lgSlideL { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: none; } }

        .lg-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: lgGradient 5s linear infinite;
        }
        @keyframes lgGradient { to { background-position: 250% 0; } }

        .lg-blob { animation: lgBlob 14s ease-in-out infinite; }
        @keyframes lgBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(40px,-30px) scale(1.12); }
          66% { transform: translate(-30px,26px) scale(.92); }
        }

        .lg-rise {
          position: absolute; bottom: -3rem;
          opacity: 0;
          animation: lgRise var(--dur, 18s) linear infinite;
          animation-delay: var(--delay, 0s);
          filter: drop-shadow(0 6px 8px rgba(120,53,15,.18));
        }
        @keyframes lgRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .55; }
          90%  { opacity: .55; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .lg-float { animation: lgFloat 5s ease-in-out infinite; }
        .lg-float-2 { animation: lgFloat 6.5s ease-in-out infinite reverse; }
        .lg-float-3 { animation: lgFloat 4.2s ease-in-out infinite; animation-delay: -1.5s; }
        @keyframes lgFloat { 0%,100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-14px) rotate(var(--r, 0deg)); } }

        .lg-spin { animation: lgSpin 22s linear infinite; }
        .lg-spin-rev { animation: lgSpin 22s linear infinite reverse; }
        .lg-spin-slow { animation: lgSpin 40s linear infinite; }
        @keyframes lgSpin { to { transform: rotate(360deg); } }

        .lg-hero-food { animation: lgBounce 3s ease-in-out infinite; }
        @keyframes lgBounce {
          0%, 100% { transform: translateY(0) scale(1) rotate(-4deg); }
          50% { transform: translateY(-10px) scale(1.06) rotate(4deg); }
        }

        .lg-pulse-ring { animation: lgPulse 2.8s ease-out infinite; }
        .lg-pulse-ring.two { animation-delay: 1.4s; }
        @keyframes lgPulse {
          0% { transform: scale(.7); opacity: .6; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        .lg-flame { animation: lgFlame 1.4s ease-in-out infinite; transform-origin: bottom center; }
        @keyframes lgFlame {
          0%, 100% { transform: scale(1) rotate(-4deg); }
          50% { transform: scale(1.18) rotate(4deg); }
        }

        .lg-wave { display: inline-block; transform-origin: 70% 70%; animation: lgWave 2.4s ease-in-out infinite; }
        @keyframes lgWave {
          0%, 60%, 100% { transform: rotate(0); }
          10%, 30% { transform: rotate(16deg); }
          20%, 40% { transform: rotate(-8deg); }
          50% { transform: rotate(10deg); }
        }

        .lg-shine { position: relative; overflow: hidden; }
        .lg-shine::after {
          content: "";
          position: absolute; top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.6), transparent);
          transform: skewX(-20deg);
          animation: lgShine 3s ease-in-out infinite;
        }
        .lg-shine:disabled::after { display: none; }
        @keyframes lgShine { 0% { left: -75%; } 55%, 100% { left: 130%; } }

        .lg-card-glow::before {
          content: "";
          position: absolute; inset: -2px; z-index: -1;
          border-radius: 34px;
          background: conic-gradient(from var(--ang, 0deg), #f97316, #fbbf24, #fb7185, #f97316);
          opacity: .55;
          filter: blur(14px);
          animation: lgAngle 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes lgAngle { to { --ang: 360deg; } }

        .lg-dots {
          background-image: radial-gradient(rgba(234,88,12,.2) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
          animation: lgDots 30s linear infinite;
        }
        @keyframes lgDots { to { background-position: 220px 220px; } }

        @media (prefers-reduced-motion: reduce) {
          .lg-up, .lg-pop, .lg-slide-left { opacity: 1; animation: none; transform: none; }
          .lg-gradient-text, .lg-blob, .lg-float, .lg-float-2, .lg-float-3,
          .lg-spin, .lg-spin-rev, .lg-spin-slow, .lg-hero-food, .lg-pulse-ring,
          .lg-flame, .lg-wave, .lg-shine::after, .lg-card-glow::before,
          .lg-dots { animation: none; }
          .lg-rise { display: none; }
        }
      `}</style>

      {/* ============ Background decor ============ */}
      <div className="lg-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="lg-blob pointer-events-none absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-orange-300/40 blur-3xl" />
      <div
        className="lg-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/40 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="lg-blob pointer-events-none absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-300/30 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      {/* Rising food particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="lg-rise"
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

      <div className="relative z-10 min-h-screen max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 px-4 sm:px-6 lg:px-10 py-8">
        {/* ============ LEFT: Showcase (desktop only) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div
              className="lg-slide-left flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="lg-float-3 w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="lg-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="lg-up lg-display mt-8 text-6xl font-extrabold leading-[1.03] tracking-tight"
              style={{ "--d": "120ms" }}
            >
              Skip the queue,
              <span className="block lg-gradient-text pb-1">eat fresh.</span>
            </h1>

            <p
              className="lg-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "240ms" }}
            >
              Order from your campus canteen in seconds and pick it up hot,
              right when it's ready.
            </p>

            {/* ===== Animated food orbit ===== */}
            <div
              className="lg-pop relative mt-10 h-80 w-full"
              style={{ "--d": "380ms" }}
            >
              <div className="absolute left-[8rem] top-1/2 -translate-y-1/2">
                <div className="lg-pulse-ring absolute -inset-0 w-44 h-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-400" />
                <div className="lg-pulse-ring two absolute -inset-0 w-44 h-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-400" />
              </div>

              <div className="absolute left-[8rem] top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72">
                <div className="lg-spin-slow absolute inset-3 rounded-full border-2 border-dashed border-orange-300" />

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-36 h-36 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 shadow-2xl shadow-orange-500/40">
                  <span className="lg-hero-food text-7xl">🍔</span>
                </div>

                <div className="lg-spin absolute inset-0">
                  {ORBIT.map(({ e, a }) => (
                    <div
                      key={e}
                      className="absolute left-1/2 top-1/2 -ml-7 -mt-7"
                      style={{
                        transform: `rotate(${a}deg) translateX(128px) rotate(${-a}deg)`,
                      }}
                    >
                      <div className="lg-spin-rev grid place-items-center w-14 h-14 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-3xl">
                        {e}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="lg-float absolute right-0 top-4 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "3deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100 text-orange-600">
                  <Flame size={20} className="lg-flame" />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Hot & fresh
                  </p>
                  <p className="text-xs text-[#8a6a52]">Made when you order</p>
                </div>
              </div>

              <div
                className="lg-float-2 absolute right-6 bottom-10 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "-3deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-amber-100 text-amber-600">
                  <Star size={20} className="fill-amber-400" />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Student favourite
                  </p>
                  <p className="text-xs text-[#8a6a52]">Loved on campus</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div
              className="lg-up mt-4 flex flex-wrap gap-3"
              style={{ "--d": "560ms" }}
            >
              {[
                { icon: Zap, text: "Order in a few taps" },
                { icon: Clock, text: "No long lines" },
                { icon: ShieldCheck, text: "Safe & secure" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="group inline-flex items-center gap-2 bg-white border border-orange-100 rounded-full pl-2 pr-4 py-1.5 text-sm font-semibold text-[#4a2a14] shadow-sm hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/20 hover:border-orange-300 transition-all duration-300"
                >
                  <span className="grid place-items-center w-7 h-7 rounded-full bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                    <Icon size={15} />
                  </span>
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ============ RIGHT: Form ============ */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
          <Link
            to="/"
            style={{ "--d": "0ms" }}
            className="lg-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-semibold mb-6 transition"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-1 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back to Home
          </Link>

          {/* Mobile logo */}
          <div
            className="lg-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="lg-float-3 w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="lg-display text-xl font-extrabold leading-none">
                Campus<span className="text-orange-500">Bite</span>
              </p>
              <p className="text-xs text-[#8a6a52] font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Card */}
          <div
            className="lg-pop lg-card-glow relative z-0 bg-white/95 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-10"
            style={{ "--d": "150ms" }}
          >
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

            <div className="mb-8">
              <h2 className="lg-display text-3xl font-extrabold tracking-tight">
                Welcome back! <span className="lg-wave">👋</span>
              </h2>
              <p className="text-[#8a6a52] mt-2 text-sm">
                Login to your account and enjoy your favourite food.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email */}
              <div className="lg-up" style={{ "--d": "300ms" }}>
                <label className="block text-sm font-bold mb-2">
                  Email Address
                </label>

                <div className="group relative">
                  <Mail
                    size={19}
                    className={`${iconClass} ${
                      showEmailError ? "!text-rose-500" : ""
                    }`}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => setEmailTouched(true)}
                    placeholder="Enter your email"
                    required
                    aria-invalid={showEmailError}
                    className={`${inputClass} pr-4 ${
                      showEmailError
                        ? "!border-rose-400 focus:!border-rose-500 focus:!ring-rose-100"
                        : ""
                    }`}
                  />
                </div>
                {showEmailError && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600">
                    Please enter a valid email (e.g. name@example.com)
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="lg-up" style={{ "--d": "380ms" }}>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-bold">Password</label>
                  <Link
                    to="/forgotPassword"
                    className="text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline underline-offset-2 transition"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="group relative">
                  <Lock size={19} className={iconClass} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 hover:scale-110 active:scale-90 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <div className="lg-up pt-1" style={{ "--d": "460ms" }}>
                <button
                  type="submit"
                  disabled={loading || !emailValid || !formData.password}
                  className="lg-shine w-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] hover:bg-right hover:-translate-y-1 hover:shadow-orange-500/50 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 transition-all duration-500"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    <>
                      <LogIn size={20} />
                      Login to Account
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Register */}
            <div
              className="lg-up mt-8 pt-6 border-t border-dashed border-orange-200"
              style={{ "--d": "540ms" }}
            >
              <p className="text-center text-[#8a6a52] text-sm">
                Don't have an account?
              </p>

              <Link
                to="/register"
                className="group mt-3 w-full flex items-center justify-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 font-bold py-3.5 rounded-2xl transition-all duration-300"
              >
                <UserPlus
                  size={19}
                  className="group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300"
                />
                Create New Account
              </Link>
            </div>
          </div>

          <p className="text-center text-[#8a6a52] text-xs mt-6">
            © {new Date().getFullYear()} CampusBite. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};
