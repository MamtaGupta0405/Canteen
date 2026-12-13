import React, { useState, useRef, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { resetPasswordThunk } from "../../Store/User/UserApi";

import {
  Lock,
  Eye,
  EyeOff,
  Mail,
  ShieldCheck,
  Utensils,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Clock,
  Check,
  X,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  KeyRound,
  Zap,
} from "lucide-react";

const PARTICLES = [
  { e: "🍔", left: "7%", dur: "16s", delay: "0s", size: "1.9rem" },
  { e: "🍕", left: "21%", dur: "20s", delay: "-6s", size: "1.6rem" },
  { e: "🍟", left: "36%", dur: "17s", delay: "-3s", size: "1.8rem" },
  { e: "☕", left: "52%", dur: "22s", delay: "-10s", size: "1.7rem" },
  { e: "🍩", left: "68%", dur: "18s", delay: "-8s", size: "1.9rem" },
  { e: "🥪", left: "83%", dur: "21s", delay: "-2s", size: "1.7rem" },
  { e: "🥤", left: "93%", dur: "19s", delay: "-5s", size: "1.6rem" },
];

export const ResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error, message } = useSelector((state) => state.userReducer);

  const [email, setEmail] = useState(location.state?.email || "");
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const inputsRef = useRef([]);

  const otp = digits.join("");
  const filledCount = digits.filter(Boolean).length;
  const passOk = newPassword.length >= 6;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
    secondsLeft % 60,
  ).padStart(2, "0")}`;

  const passScore = useMemo(() => {
    let s = 0;
    if (newPassword.length >= 6) s++;
    if (/[A-Z]/.test(newPassword)) s++;
    if (/\d/.test(newPassword)) s++;
    if (/[^A-Za-z0-9]/.test(newPassword)) s++;
    return s;
  }, [newPassword]);

  const strengthMeta = useMemo(() => {
    if (!newPassword) return { label: "", bar: "bg-orange-100", text: "" };
    if (passScore <= 1)
      return { label: "Weak", bar: "bg-red-500", text: "text-red-600" };
    if (passScore === 2)
      return { label: "Fair", bar: "bg-orange-500", text: "text-orange-600" };
    if (passScore === 3)
      return { label: "Good", bar: "bg-amber-500", text: "text-amber-600" };
    return { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-600" };
  }, [newPassword, passScore]);

  const focusInput = (i) => inputsRef.current[i]?.focus();

  const handleDigitChange = (i, value) => {
    const v = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 5) focusInput(i + 1);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) focusInput(i - 1);
    if (e.key === "ArrowLeft" && i > 0) focusInput(i - 1);
    if (e.key === "ArrowRight" && i < 5) focusInput(i + 1);
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((d, idx) => (next[idx] = d));
    setDigits(next);
    focusInput(Math.min(pasted.length, 5));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      return;
    }

    if (newPassword.length < 6) {
      return;
    }

    try {
      await dispatch(
        resetPasswordThunk({
          email,
          otp,
          newPassword,
        }),
      ).unwrap();

      setDigits(["", "", "", "", "", ""]);
      setNewPassword("");

      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 text-sm font-semibold text-[#2b1608] placeholder:text-[#b8998a] outline-none transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-orange-500/10";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-300 pointer-events-none";

  return (
    <div className="rp-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .rp-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .rp-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .rp-up { opacity: 0; animation: rpUp .75s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rpUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

        .rp-pop { opacity: 0; animation: rpPop .8s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rpPop { from { opacity: 0; transform: scale(.9) translateY(20px); } to { opacity: 1; transform: none; } }

        .rp-slide { opacity: 0; animation: rpSlide .85s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rpSlide { from { opacity: 0; transform: translateX(-32px); } to { opacity: 1; transform: none; } }

        .rp-digit-pop { animation: rpDigitPop .26s cubic-bezier(.34,1.56,.64,1); }
        @keyframes rpDigitPop {
          0%   { transform: scale(.86); }
          60%  { transform: scale(1.08); }
          100% { transform: scale(1); }
        }

        .rp-check { animation: rpCheck .35s cubic-bezier(.3,1.6,.5,1) both; }
        @keyframes rpCheck { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }

        .rp-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: rpGradient 5s linear infinite;
        }
        @keyframes rpGradient { to { background-position: 250% 0; } }

        .rp-blob { animation: rpBlob 14s ease-in-out infinite; }
        @keyframes rpBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(36px,-26px) scale(1.1); }
          66% { transform: translate(-26px,22px) scale(.93); }
        }

        .rp-rise {
          position: absolute; bottom: -3rem; opacity: 0;
          animation: rpRise var(--dur, 18s) linear infinite;
          animation-delay: var(--delay, 0s);
          filter: drop-shadow(0 6px 8px rgba(120,53,15,.15));
        }
        @keyframes rpRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .5; }
          90%  { opacity: .5; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .rp-float { animation: rpFloat 4.6s ease-in-out infinite; }
        .rp-float-2 { animation: rpFloat 5.8s ease-in-out infinite reverse; }
        @keyframes rpFloat { 0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-12px) rotate(var(--r, 0deg)); } }

        .rp-spin-slow { animation: rpSpin 32s linear infinite; }
        @keyframes rpSpin { to { transform: rotate(360deg); } }

        .rp-pulse-ring { animation: rpPulse 2.8s ease-out infinite; }
        .rp-pulse-ring.two { animation-delay: 1.4s; }
        @keyframes rpPulse {
          0% { transform: scale(.75); opacity: .65; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        .rp-shine { position: relative; overflow: hidden; }
        .rp-shine::after {
          content: ""; position: absolute; top: 0; left: -75%;
          width: 48%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: rpShine 3.2s ease-in-out infinite;
        }
        .rp-shine:disabled::after { display: none; }
        @keyframes rpShine { 0% { left: -75%; } 55%, 100% { left: 135%; } }

        .rp-card-glow::before {
          content: ""; position: absolute; inset: -2px; z-index: -1;
          border-radius: 34px;
          background: conic-gradient(from var(--ang, 0deg), #f97316, #fbbf24, #fb7185, #f97316);
          opacity: .5; filter: blur(14px);
          animation: rpAngle 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes rpAngle { to { --ang: 360deg; } }

        .rp-dots {
          background-image: radial-gradient(rgba(234,88,12,.18) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        @media (prefers-reduced-motion: reduce) {
          .rp-up, .rp-pop, .rp-slide, .rp-check { opacity: 1; animation: none; transform: none; }
          .rp-gradient-text, .rp-blob, .rp-float, .rp-float-2, .rp-spin-slow, .rp-pulse-ring, .rp-shine::after, .rp-card-glow::before, .rp-digit-pop { animation: none; }
          .rp-rise { display: none; }
        }
      `}</style>

      {/* Ambient Background Decor */}
      <div className="rp-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="rp-blob pointer-events-none absolute -top-24 -left-24 w-[25rem] h-[25rem] rounded-full bg-orange-300/35 blur-3xl" />
      <div
        className="rp-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/35 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />

      {/* Rising Food Particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="rp-rise"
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
        {/* ============ LEFT: Animated Final Step Showcase (Desktop) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div
              className="rp-slide flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="rp-float w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="rp-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="rp-up rp-display mt-8 text-6xl font-extrabold leading-[1.04] tracking-tight"
              style={{ "--d": "110ms" }}
            >
              Almost done.
              <span className="block rp-gradient-text pb-1">
                Set a fresh password.
              </span>
            </h1>

            <p
              className="rp-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "220ms" }}
            >
              Enter the 6-digit verification code we emailed you, pick a strong
              new password, and get right back to ordering.
            </p>

            {/* Animated Key + Shield Hub */}
            <div
              className="rp-pop relative mt-9 h-68 w-full"
              style={{ "--d": "330ms" }}
            >
              <div className="absolute left-[8.5rem] top-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 grid place-items-center">
                <div className="rp-pulse-ring absolute w-38 h-38 rounded-full border-2 border-orange-400" />
                <div className="rp-pulse-ring two absolute w-38 h-38 rounded-full border-2 border-amber-400" />
                <div className="rp-spin-slow absolute inset-2 rounded-full border-2 border-dashed border-orange-300" />

                <div className="rp-float relative grid place-items-center w-30 h-30 rounded-[2rem] bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-white shadow-2xl shadow-orange-500/40">
                  <KeyRound size={54} strokeWidth={2.2} />
                </div>
              </div>

              {/* Floating Info Badges */}
              <div
                className="rp-float absolute right-2 top-4 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600">
                  <ShieldCheck size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    OTP Verified Reset
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Encrypted account update
                  </p>
                </div>
              </div>

              <div
                className="rp-float-2 absolute right-6 bottom-5 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "-2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100 text-orange-600">
                  <Zap size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Instant Access
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Login immediately after
                  </p>
                </div>
              </div>
            </div>

            {/* Recovery Steps Pill Row */}
            <div
              className="rp-up mt-4 flex flex-wrap gap-2.5"
              style={{ "--d": "460ms" }}
            >
              {[
                { label: "1. OTP Sent", done: true },
                { label: "2. Reset Password", active: true },
                { label: "3. Login & Order", done: false },
              ].map((step) => (
                <span
                  key={step.label}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition ${
                    step.active
                      ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-400/30"
                      : step.done
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-white text-[#8a6a52] border-orange-100"
                  }`}
                >
                  {step.done && <CheckCircle2 size={13} />}
                  {step.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ============ RIGHT: Reset Password Card ============ */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
          <Link
            to="/login"
            style={{ "--d": "0ms" }}
            className="rp-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-bold mb-6 transition"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 shadow-xs group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-1 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back to Login
          </Link>

          {/* Mobile Logo */}
          <div
            className="rp-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="rp-float w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="rp-display text-xl font-extrabold leading-none">
                Campus<span className="text-orange-500">Bite</span>
              </p>
              <p className="text-xs text-[#8a6a52] font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Card */}
          <div
            className="rp-pop rp-card-glow relative z-0 bg-white/95 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-9"
            style={{ "--d": "130ms" }}
          >
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500" />

            <div className="text-center mb-6">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="rp-pulse-ring absolute inset-0 rounded-2xl bg-orange-300/60" />
                <div className="rp-float relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-400/35 flex items-center justify-center">
                  <ShieldCheck size={30} />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3 py-1 text-[11px] font-extrabold text-orange-700 mb-2">
                <Sparkles size={12} /> Final Step · New Credentials
              </div>

              <h2 className="rp-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2b1608]">
                Reset Password
              </h2>
              <p className="text-[#8a6a52] mt-1.5 text-xs sm:text-sm">
                Verify your 6-digit OTP and create a new password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="rp-up" style={{ "--d": "210ms" }}>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6b4a35] mb-2">
                  Email Address
                </label>
                <div className="group relative">
                  <Mail size={18} className={iconClass} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className={`${inputClass} pr-4`}
                  />
                </div>
              </div>

              {/* OTP Boxes */}
              <div className="rp-up" style={{ "--d": "290ms" }}>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[#6b4a35]">
                    Verification OTP
                  </label>
                  <span className="text-[11px] font-extrabold text-orange-600">
                    {filledCount}/6 digits
                  </span>
                </div>

                <div className="flex justify-between gap-1.5 sm:gap-2.5">
                  {digits.map((d, i) => (
                    <input
                      key={i}
                      ref={(el) => (inputsRef.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      autoComplete={i === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={d}
                      onChange={(e) => handleDigitChange(i, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(i, e)}
                      onPaste={handlePaste}
                      onFocus={(e) => e.target.select()}
                      className={`w-11 h-14 sm:w-12 sm:h-15 text-center text-2xl font-extrabold text-[#2b1608] rounded-2xl border-2 outline-none transition-all duration-200 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-1 ${
                        d
                          ? "rp-digit-pop bg-[#fff6ec] border-orange-400 shadow-sm shadow-orange-200"
                          : "bg-[#fffaf5] border-orange-100 hover:border-orange-300"
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold border ${
                      secondsLeft > 0
                        ? "bg-orange-50 border-orange-200 text-orange-700"
                        : "bg-red-50 border-red-200 text-red-600"
                    }`}
                  >
                    <Clock size={13} />
                    {secondsLeft > 0
                      ? `Code valid for ${formattedTime}`
                      : "Code expired — request a new OTP"}
                  </span>
                </div>
              </div>

              {/* New Password */}
              <div className="rp-up" style={{ "--d": "370ms" }}>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6b4a35] mb-2">
                  New Password
                </label>
                <div className="group relative">
                  <Lock size={18} className={iconClass} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create your new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 hover:scale-110 active:scale-90 transition cursor-pointer"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {newPassword && (
                  <div className="rp-check mt-2.5 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            i <= passScore ? strengthMeta.bar : "bg-orange-100"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span
                        className={`flex items-center gap-1 ${
                          passOk ? "text-emerald-600" : "text-[#b8998a]"
                        }`}
                      >
                        {passOk ? <Check size={13} /> : <X size={13} />}
                        At least 6 characters
                      </span>
                      <span className={`font-extrabold ${strengthMeta.text}`}>
                        {strengthMeta.label}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-2xl p-3">
                  <AlertCircle
                    size={18}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  <p className="text-xs sm:text-sm text-red-700 font-semibold">
                    {error}
                  </p>
                </div>
              )}

              {/* Success */}
              {message && (
                <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <p className="text-xs sm:text-sm text-emerald-700 font-semibold">
                    {message}
                  </p>
                </div>
              )}

              {/* Submit */}
              <div className="rp-up pt-1" style={{ "--d": "440ms" }}>
                <button
                  type="submit"
                  disabled={
                    loading || otp.length !== 6 || !passOk || !email.trim()
                  }
                  className="rp-shine group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] hover:bg-right hover:-translate-y-1 hover:shadow-orange-500/45 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-orange-500/30 transition-all duration-500 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Resetting Password...
                    </>
                  ) : (
                    <>
                      Reset Password
                      <ArrowRight
                        size={19}
                        className="group-hover:translate-x-1.5 transition-transform duration-300"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Back to Login */}
            <div className="mt-6 pt-5 border-t border-dashed border-orange-200 text-center">
              <p className="text-xs sm:text-sm text-[#8a6a52]">
                Remembered your password?{" "}
                <Link
                  to="/login"
                  className="text-orange-600 font-extrabold hover:text-orange-700 hover:underline underline-offset-2 transition"
                >
                  Back to Login
                </Link>
              </p>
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
